import React from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { PROCESSING_STEPS } from '../hooks/usePrediction';

export default function ProcessingAnimation({ loading, activeStepIndex }) {
  if (!loading && activeStepIndex < 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-2xl p-5 border-cyan-500/30"
      aria-live="polite"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
          AI Inference Pipeline
        </span>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {Math.min(activeStepIndex + 1, PROCESSING_STEPS.length)} /{' '}
          {PROCESSING_STEPS.length}
        </span>
      </div>

      <div className="space-y-2">
        {PROCESSING_STEPS.map((step, idx) => {
          const done = !loading ? idx <= activeStepIndex : idx < activeStepIndex;
          const active = loading && idx === activeStepIndex;

          return (
            <div
              key={step}
              className={`flex items-center gap-2.5 text-xs font-mono transition-opacity ${
                done || active ? 'opacity-100' : 'opacity-35'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  done
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : active
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                {done ? (
                  <Check className="w-3 h-3" aria-hidden="true" />
                ) : active ? (
                  <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>
              <span
                className={
                  done
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : active
                    ? 'text-cyan-600 dark:text-cyan-300 font-semibold'
                    : 'text-slate-500'
                }
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
