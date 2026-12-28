import React from 'react';
import { motion } from 'framer-motion';
import {
  Sun,
  Gauge,
  Zap,
  Thermometer,
  Cpu,
  Wifi,
  Server,
  BrainCircuit,
  ShieldAlert,
  LayoutDashboard,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';

const PIPELINE_NODES = [
  { id: 'panel', title: 'Solar Panel', sub: 'PV Array Source', icon: Sun, tier: 'field' },
  { id: 'voltage', title: 'Voltage Sensor', sub: 'DC Bus (V)', icon: Zap, tier: 'sensor' },
  { id: 'current', title: 'Current Sensor', sub: 'String Load (A)', icon: Gauge, tier: 'sensor' },
  { id: 'irradiance', title: 'Irradiance Sensor', sub: 'Solar Flux (W/m²)', icon: Sun, tier: 'sensor' },
  { id: 'temp', title: 'Temperature Sensor', sub: 'Cell Temp (°C)', icon: Thermometer, tier: 'sensor' },
  { id: 'esp32', title: 'ESP32', sub: 'Edge Acquisition', icon: Cpu, tier: 'edge' },
  { id: 'wifi', title: 'Wi-Fi', sub: 'JSON Telemetry', icon: Wifi, tier: 'edge' },
  { id: 'api', title: 'PV-Guard API', sub: 'FastAPI /predict', icon: Server, tier: 'cloud' },
  { id: 'ml', title: 'ML Model', sub: 'Random Forest', icon: BrainCircuit, tier: 'cloud' },
  { id: 'fault', title: 'Fault Prediction', sub: '5-Class Probabilities', icon: ShieldAlert, tier: 'output' },
  { id: 'dash', title: 'Dashboard', sub: 'Live Diagnostics UI', icon: LayoutDashboard, tier: 'output' },
];

const TIER_STYLES = {
  field: 'border-amber-500/40 text-amber-500 dark:text-amber-400 bg-amber-500/10',
  sensor: 'border-cyan-500/40 text-cyan-600 dark:text-cyan-400 bg-cyan-500/10',
  edge: 'border-indigo-500/40 text-indigo-600 dark:text-indigo-400 bg-indigo-500/10',
  cloud: 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10',
  output: 'border-amber-500/40 text-amber-600 dark:text-amber-400 bg-amber-500/10',
};

export default function SystemArchitecture() {
  return (
    <section
      id="architecture"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#080d18]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400">
            System Architecture
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
            End-to-End Edge-to-AI Telemetry Pipeline
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm sm:text-base">
            From photovoltaic array sensing on ESP32 hardware to real-time
            Random Forest classification on the FastAPI backend.
          </p>
        </motion.div>

        {/* Responsive Animated Pipeline */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PIPELINE_NODES.map((node, idx) => {
              const Icon = node.icon;
              const isLast = idx === PIPELINE_NODES.length - 1;
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative flex items-center gap-3"
                >
                  <div className="w-full glass-panel rounded-xl p-4 hover:border-amber-500/50 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
                          TIER_STYLES[node.tier]
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-slate-900 dark:text-white mt-3">
                      {node.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                      {node.sub}
                    </p>
                  </div>

                  {!isLast && (
                    <div
                      className="hidden lg:flex items-center justify-center text-cyan-500/70 shrink-0 -mr-2"
                      aria-hidden="true"
                    >
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.8,
                          delay: idx * 0.12,
                        }}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Animated Data Flow Status Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 glass-panel rounded-xl p-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-300">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                ACTIVE DATA PATH: PV Sensors → ESP32 → Wi-Fi →{' '}
                <code className="text-amber-500">POST /predict</code> → Random Forest
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-600 dark:text-cyan-400">
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>5 Features In · 5 Fault Probabilities Out</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
