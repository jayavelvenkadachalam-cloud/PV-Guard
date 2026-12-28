import { useState, useCallback, useRef } from 'react';
import { predictFault, validateSensorValues } from '../services/api';

export const PROCESSING_STEPS = [
  'Receiving Sensor Data',
  'Validating Measurements',
  'Preparing ML Features',
  'Running Random Forest Model',
  'Calculating Probabilities',
  'Generating Fault Prediction',
  'Analysis Complete',
];

export const DEFAULT_SENSORS = {
  current_A: 10.5,
  voltage_V: 230.0,
  power_W: 2415.0,
  irradiance: 850.0,
  panel_temp_C: 35.0,
};

export function usePrediction() {
  const [sensorValues, setSensorValues] = useState(DEFAULT_SENSORS);
  const [fieldErrors, setFieldErrors] = useState({});
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const [error, setError] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [predictionHistory, setPredictionHistory] = useState([]);
  const isRunningRef = useRef(false);

  const updateSensor = useCallback((key, value) => {
    setSensorValues((prev) => ({
      ...prev,
      [key]: value,
    }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const analyze = useCallback(async (overrideValues = null) => {
    if (isRunningRef.current) return;
    const targetValues = overrideValues || sensorValues;

    const { isValid, errors } = validateSensorValues(targetValues);
    if (!isValid) {
      setFieldErrors(errors);
      setError('Please check the sensor values.');
      setStatusMessage('');
      return;
    }

    isRunningRef.current = true;
    setFieldErrors({});
    setError(null);
    setLoading(true);
    setStatusMessage('Analyzing PV system...');
    setActiveStepIndex(0);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const stepDelay = prefersReducedMotion ? 25 : 220;

    // Run real API request concurrently with staged processing indicator
    const apiPromise = predictFault(targetValues);

    const animationPromise = (async () => {
      for (let i = 0; i < PROCESSING_STEPS.length - 1; i++) {
        setActiveStepIndex(i);
        await new Promise((r) => setTimeout(r, stepDelay));
      }
    })();

    try {
      const [result] = await Promise.all([apiPromise, animationPromise]);
      setActiveStepIndex(PROCESSING_STEPS.length - 1);
      setPrediction(result);
      setStatusMessage('Analysis completed');
      setPredictionHistory((prev) => [
        {
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }),
          ...targetValues,
          prediction: result.prediction,
          confidence: result.confidence,
        },
        ...prev.slice(0, 9),
      ]);
    } catch (err) {
      setActiveStepIndex(-1);
      setError(err.message || 'Unable to connect to PV-Guard AI service.');
      setStatusMessage('');
    } finally {
      setLoading(false);
      isRunningRef.current = false;
    }
  }, [sensorValues]);

  return {
    sensorValues,
    setSensorValues,
    updateSensor,
    fieldErrors,
    prediction,
    loading,
    activeStepIndex,
    error,
    statusMessage,
    predictionHistory,
    analyze,
  };
}
