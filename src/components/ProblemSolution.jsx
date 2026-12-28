import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Cpu, Database, Layers, Radio, Server, Zap } from 'lucide-react';

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }

    let frame;
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const STATS = [
  { label: 'Input Parameters', value: 5, numeric: true, icon: Layers },
  { label: 'Fault Classes', value: 5, numeric: true, icon: AlertTriangle },
  { label: 'ML Powered', text: 'Random Forest', icon: Cpu },
  { label: 'FastAPI Backend', text: 'REST Inference', icon: Server },
  { label: 'Edge AI Architecture', text: 'ESP32 + Cloud', icon: Radio },
  { label: 'Real-time API', text: 'Live /predict', icon: Zap },
];

export default function ProblemSolution() {
  return (
    <section className="py-20 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Problem & Solution */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-500 dark:text-rose-400 text-xs font-mono mb-4">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              THE CHALLENGE
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Silent PV Array Faults Reduce Yield &amp; Reliability
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Photovoltaic installations face partial shading, module degradation,
              open-circuit strings, and short-circuit faults. Without automated
              telemetry and pattern classification, these anomalies go undetected
              for weeks—causing energy loss and thermal stress.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono mb-4">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              PV-GUARD SOLUTION
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Edge Telemetry + Machine Learning Fault Classification
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              PV-Guard pairs ESP32-based electrical and environmental sensing with
              a trained Random Forest classifier served via FastAPI. Five live
              parameters are evaluated in real time to return fault class and
              per-class confidence probabilities.
            </p>
          </motion.div>
        </div>

        {/* Project Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-panel rounded-xl p-4 flex flex-col justify-between"
              >
                <Icon
                  className="w-4 h-4 text-amber-500 mb-3"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-mono">
                    {stat.numeric ? (
                      <AnimatedCounter target={stat.value} />
                    ) : (
                      <span className="text-base sm:text-lg">{stat.text}</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
