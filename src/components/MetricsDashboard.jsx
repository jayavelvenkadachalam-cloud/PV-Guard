import React from 'react';
import { motion } from 'framer-motion';
import { Gauge, Zap, BatteryCharging, Sun, Thermometer } from 'lucide-react';

const METRICS = [
  {
    key: 'current_A',
    label: 'Current',
    unit: 'A',
    icon: Gauge,
    color: 'text-cyan-400',
    stroke: '#22d3ee',
    nominal: (v) => v >= 0 && v <= 25,
    bars: [55, 62, 58, 70, 68, 74, 72],
  },
  {
    key: 'voltage_V',
    label: 'Voltage',
    unit: 'V',
    icon: Zap,
    color: 'text-amber-400',
    stroke: '#fbbf24',
    nominal: (v) => v >= 100 && v <= 550,
    bars: [78, 80, 79, 82, 81, 80, 82],
  },
  {
    key: 'power_W',
    label: 'Power',
    unit: 'W',
    icon: BatteryCharging,
    color: 'text-emerald-400',
    stroke: '#10b981',
    nominal: (v) => v > 0,
    bars: [50, 60, 65, 72, 76, 80, 84],
  },
  {
    key: 'irradiance',
    label: 'Irradiance',
    unit: 'W/m²',
    icon: Sun,
    color: 'text-orange-400',
    stroke: '#fb923c',
    nominal: (v) => v >= 50,
    bars: [64, 68, 74, 79, 82, 85, 83],
  },
  {
    key: 'panel_temp_C',
    label: 'Panel Temperature',
    unit: '°C',
    icon: Thermometer,
    color: 'text-rose-400',
    stroke: '#f43f5e',
    nominal: (v) => v <= 75,
    bars: [42, 46, 50, 54, 53, 56, 55],
  },
];

export default function MetricsDashboard({ sensorValues }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {METRICS.map((m, idx) => {
        const Icon = m.icon;
        const val = Number(sensorValues[m.key] ?? 0);
        const isNominal = m.nominal(val);

        return (
          <motion.div
            key={m.key}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="glass-panel rounded-xl p-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${m.color}`} aria-hidden="true" />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {m.label}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isNominal
                    ? 'bg-emerald-500/10 text-emerald-500'
                    : 'bg-amber-500/10 text-amber-500'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isNominal ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                {isNominal ? 'NOM' : 'CHK'}
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-2">
              <div>
                <motion.span
                  key={val}
                  initial={{ opacity: 0.5, y: 2 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-2xl font-bold font-mono text-slate-900 dark:text-white"
                >
                  {Number.isFinite(val) ? val.toFixed(m.key === 'power_W' || m.key === 'irradiance' ? 0 : 1) : '—'}
                </motion.span>
                <span className="ml-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                  {m.unit}
                </span>
              </div>

              {/* Mini trend bars */}
              <div className="flex items-end gap-0.5 h-6" aria-hidden="true">
                {m.bars.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%`, backgroundColor: m.stroke }}
                    className="w-1 rounded-t opacity-70"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
