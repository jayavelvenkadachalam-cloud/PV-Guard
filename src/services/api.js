const RAW_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://pv-guard-4.onrender.com';

export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, '');
export const PREDICT_ENDPOINT = `${API_BASE_URL}/predict`;

export const SENSOR_LIMITS = {
  current_A: { min: 0, max: 30, step: 0.1, unit: 'A', label: 'Current' },
  voltage_V: { min: 0, max: 600, step: 0.5, unit: 'V', label: 'Voltage' },
  power_W: { min: 0, max: 10000, step: 1, unit: 'W', label: 'Power' },
  irradiance: { min: 0, max: 1500, step: 1, unit: 'W/m²', label: 'Irradiance' },
  panel_temp_C: {
    min: -40,
    max: 120,
    step: 0.5,
    unit: '°C',
    label: 'Panel Temperature',
  },
};

export function validateSensorValues(values) {
  const errors = {};
  for (const [key, cfg] of Object.entries(SENSOR_LIMITS)) {
    const val = Number(values[key]);
    if (!Number.isFinite(val)) {
      errors[key] = `${cfg.label} must be a valid number.`;
    } else if (val < cfg.min || val > cfg.max) {
      errors[key] = `${cfg.label} must be between ${cfg.min} and ${cfg.max} ${cfg.unit}.`;
    }
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export async function checkApiHealth(timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE_URL}/`, {
      method: 'GET',
      signal: controller.signal,
    });
    if (!res.ok) return { online: false };
    const data = await res.json();
    return { online: true, info: data };
  } catch {
    return { online: false };
  } finally {
    clearTimeout(timer);
  }
}

export async function predictFault(payload, timeoutMs = 30000) {
  const { isValid, errors } = validateSensorValues(payload);
  if (!isValid) {
    const firstMsg = Object.values(errors)[0] || 'Please check the sensor values.';
    const err = new Error(firstMsg);
    err.code = 'INVALID_INPUT';
    err.fieldErrors = errors;
    throw err;
  }

  const sanitized = {
    current_A: Number(payload.current_A),
    voltage_V: Number(payload.voltage_V),
    power_W: Number(payload.power_W),
    irradiance: Number(payload.irradiance),
    panel_temp_C: Number(payload.panel_temp_C),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(PREDICT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sanitized),
      signal: controller.signal,
    });

    if (!response.ok) {
      const err = new Error(
        response.status >= 500
          ? 'Unable to connect to PV-Guard AI service.'
          : 'Please check the sensor values.'
      );
      err.code = 'API_ERROR';
      err.status = response.status;
      throw err;
    }

    const data = await response.json().catch(() => null);
    if (
      !data ||
      typeof data.prediction !== 'string' ||
      typeof data.confidence !== 'number' ||
      !data.probabilities ||
      typeof data.probabilities !== 'object'
    ) {
      const err = new Error('Unable to connect to PV-Guard AI service.');
      err.code = 'EMPTY_RESPONSE';
      throw err;
    }

    return data;
  } catch (error) {
    if (error.name === 'AbortError') {
      const err = new Error(
        'PV-Guard AI service timed out. The server may be waking up—please try again.'
      );
      err.code = 'TIMEOUT';
      throw err;
    }
    if (error.code) throw error;

    const err = new Error('Unable to connect to PV-Guard AI service.');
    err.code = 'NETWORK_ERROR';
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
