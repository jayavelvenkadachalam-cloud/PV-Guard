import React from 'react';
import { Minus, Plus, Play, RotateCcw, Loader2 } from 'lucide-react';
import { SENSOR_LIMITS } from '../services/api';
import { DEFAULT_SENSORS } from '../hooks/usePrediction';

const PRESETS = [
  {
    name: 'Nominal Baseline',
    values: { current_A: 10.5, voltage_V: 230, power_W: 2415, irradiance: 850, panel_temp_C: 35 },
  },
  {
    name: 'Low Current / Shading',
    values: { current_A: 3.2, voltage_V: 218, power_W: 697.6, irradiance: 820, panel_temp_C: 42 },
  },
  {
    name: 'Zero Current / Open',
    values: { current_A: 0.0, voltage_V: 245, power_W: 0, irradiance: 860, panel_temp_C: 33 },
  },
];

export default function SensorInput({
  sensorValues,
  onChange,
  onReset,
  onAnalyze,
  fieldErrors,
  loading,
}) {
  const handleStep = (key, delta) => {
    const cfg = SENSOR_LIMITS[key];
    const next = Math.min(
      cfg.max,
      Math.max(cfg.min, Number((Number(sensorValues[key] || 0) + delta).toFixed(2)))
    );
    onChange(key, next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAnalyze();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel rounded-2xl p-6 sm:p-7 space-y-6"
      noValidate
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Interactive Sensor Telemetry
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Adjust PV parameters or load a test profile, then run ML inference.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onReset(DEFAULT_SENSORS)}
          className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Quick Test Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => onReset(preset.values)}
            className="text-xs font-mono px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            {preset.name}
          </button>
        ))}
      </div>

      {/* 5 Sensor Controls */}
      <div className="space-y-5">
        {Object.entries(SENSOR_LIMITS).map(([key, cfg]) => {
          const val = sensorValues[key];
          const err = fieldErrors[key];
          const pct = Math.min(
            100,
            Math.max(0, ((Number(val) - cfg.min) / (cfg.max - cfg.min)) * 100)
          );

          return (
            <div key={key} className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`input-${key}`}
                  className="text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  {cfg.label}{' '}
                  <span className="text-xs font-mono text-slate-400">
                    ({cfg.unit})
                  </span>
                </label>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={`Decrease ${cfg.label}`}
                    onClick={() => handleStep(key, -cfg.step)}
                    className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <input
                    id={`input-${key}`}
                    type="number"
                    min={cfg.min}
                    max={cfg.max}
                    step={cfg.step}
                    value={val}
                    onChange={(e) =>
                      onChange(
                        key,
                        e.target.value === '' ? '' : parseFloat(e.target.value)
                      )
                    }
                    className={`w-24 text-right font-mono text-sm px-2.5 py-1 rounded-md border bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${
                      err
                        ? 'border-rose-500 focus:ring-rose-500'
                        : 'border-slate-300 dark:border-slate-700 focus:ring-amber-500'
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={`Increase ${cfg.label}`}
                    onClick={() => handleStep(key, cfg.step)}
                    className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <input
                type="range"
                aria-label={`${cfg.label} slider`}
                min={cfg.min}
                max={cfg.max}
                step={cfg.step}
                value={Number.isFinite(Number(val)) ? Number(val) : cfg.min}
                onChange={(e) => onChange(key, parseFloat(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #f59e0b ${pct}%, rgba(100,116,139,0.25) ${pct}%)`,
                }}
                className="w-full pv-slider"
              />

              {err && (
                <p className="text-xs text-rose-500 font-medium" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            Analyzing PV system...
          </>
        ) : (
          <>
            <Play className="w-4 h-4 fill-current" aria-hidden="true" />
            Analyze PV System
          </>
        )}
      </button>
    </form>
  );
}
