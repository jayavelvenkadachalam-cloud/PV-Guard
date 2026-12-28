import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Cpu, ShieldCheck } from 'lucide-react';

const SolarScene = lazy(() => import('./SolarScene'));

export default function Hero({ sensorValues, apiOnline }) {
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden tech-grid"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[360px] rounded-full bg-amber-500/10 dark:bg-amber-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur-md text-xs font-mono">
              <span
                className={`h-2 w-2 rounded-full ${
                  apiOnline === true
                    ? 'bg-emerald-400 animate-pulse'
                    : apiOnline === false
                    ? 'bg-amber-400'
                    : 'bg-cyan-400 animate-pulse'
                }`}
              />
              <span className="text-slate-700 dark:text-slate-300">
                {apiOnline === true
                  ? 'Render ML API Connected'
                  : 'Edge AI + FastAPI ML Engine'}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                PV-Guard
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-amber-600 dark:text-amber-400">
                Edge AI Enabled Fault Detection in Solar PV Systems
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Intelligent solar monitoring powered by machine learning, real-time
              sensor data, and predictive fault detection.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#monitor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm sm:text-base transition-all shadow-lg shadow-amber-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Launch AI Monitor
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#architecture"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Compass className="w-4 h-4 text-cyan-500" aria-hidden="true" />
                Explore System
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <Cpu className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                  MODEL
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  Random Forest
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" aria-hidden="true" />
                  CLASSES
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  5 Fault States
                </p>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  TELEMETRY
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                  5 Live Inputs
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 h-[340px] sm:h-[420px] lg:h-[480px]"
          >
            <Suspense
              fallback={
                <div className="w-full h-full rounded-2xl border border-slate-800 bg-slate-950/80 flex items-center justify-center text-sm font-mono text-slate-400">
                  Initializing 3D PV Array...
                </div>
              }
            >
              <SolarScene sensorValues={sensorValues} isMobile={isMobile} />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
