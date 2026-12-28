import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';

function getPredictionStyle(label = '') {
  const lower = label.toLowerCase();
  if (lower === 'normal') {
    return {
      badge: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/40',
      bar: 'bg-emerald-500',
      severity: 'Safe',
      Icon: ShieldCheck,
    };
  }
  if (lower.includes('degradation') || lower.includes('shading')) {
    return {
      badge: 'bg-amber-500/15 text-amber-500 border-amber-500/40',
      bar: 'bg-amber-500',
      severity: 'Warning',
      Icon: ShieldAlert,
    };
  }
  return {
    badge: 'bg-rose-500/15 text-rose-500 border-rose-500/40',
    bar: 'bg-rose-500',
    severity: 'Critical',
    Icon: ShieldAlert,
  };
}

export default function PredictionPanel({
  prediction,
  loading,
  error,
  statusMessage,
}) {
  const entries = prediction?.probabilities
    ? Object.entries(prediction.probabilities).sort((a, b) => b[1] - a[1])
    : [];

  const style = getPredictionStyle(prediction?.prediction);
  const PredIcon = style.Icon;

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-6">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            AI System Status
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Live prediction &amp; class probabilities from Render ML API
          </p>
        </div>
        {statusMessage && !error && (
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            {statusMessage}
          </span>
        )}
      </div>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 flex items-start gap-3 text-sm text-rose-600 dark:text-rose-300"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Diagnostics Alert</p>
            <p className="text-xs mt-0.5 opacity-90">{error}</p>
          </div>
        </div>
      )}

      {/* Empty / Initial State */}
      {!prediction && !loading && !error && (
        <div className="py-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center mx-auto">
            <Activity className="w-6 h-6 text-amber-500" aria-hidden="true" />
          </div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Ready for Real-Time ML Diagnostics
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            Click <strong>Analyze PV System</strong> to send sensor telemetry to{' '}
            <code className="font-mono text-amber-500">/predict</code> and view
            live fault classification.
          </p>
        </div>
      )}

      {/* Real Prediction Output */}
      {prediction && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-100/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Predicted Condition
              </span>
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-base font-bold ${style.badge}`}
                >
                  <PredIcon className="w-4 h-4" aria-hidden="true" />
                  {prediction.prediction}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  Severity: {style.severity}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Confidence
              </span>
              <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white">
                {(prediction.confidence * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          {/* Class Probabilities */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Class Probability Distribution
            </h4>
            <div className="space-y-3">
              {entries.map(([cls, prob], idx) => {
                const pct = (prob * 100).toFixed(1);
                const isWinner = cls === prediction.prediction;
                return (
                  <div key={cls} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span
                        className={`font-medium ${
                          isWinner
                            ? 'text-slate-900 dark:text-white font-semibold'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {cls}
                      </span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(0, Math.min(100, prob * 100))}%` }}
                        transition={{ duration: 0.55, delay: idx * 0.05 }}
                        className={`h-full rounded-full ${
                          isWinner ? style.bar : 'bg-slate-400 dark:bg-slate-600'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
