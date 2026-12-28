import React from 'react';
import { motion } from 'framer-motion';

function HardwareIllustration({ type }) {
  switch (type) {
    case 'esp32':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-24" aria-hidden="true">
          <rect x="20" y="10" width="80" height="52" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <rect x="34" y="20" width="32" height="32" rx="3" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.2" />
          <path d="M74 22 h14 v12 h-14 z" fill="#f59e0b" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1" />
          {[16, 24, 32, 40, 48].map((y) => (
            <React.Fragment key={y}>
              <line x1="12" y1={y} x2="20" y2={y} stroke="#94a3b8" strokeWidth="2" />
              <line x1="100" y1={y} x2="108" y2={y} stroke="#94a3b8" strokeWidth="2" />
            </React.Fragment>
          ))}
        </svg>
      );
    case 'voltage':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-24" aria-hidden="true">
          <rect x="24" y="14" width="72" height="44" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <path d="M58 20 L48 38 H58 L54 52 L72 32 H61 Z" fill="#fbbf24" />
        </svg>
      );
    case 'current':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-24" aria-hidden="true">
          <circle cx="60" cy="36" r="24" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.8" />
          <path d="M36 36 Q48 20 60 36 T84 36" fill="none" stroke="#22d3ee" strokeWidth="2.2" />
        </svg>
      );
    case 'irradiance':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-24" aria-hidden="true">
          <circle cx="60" cy="36" r="14" fill="#f59e0b" fillOpacity="0.25" stroke="#fbbf24" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="60"
              y1="12"
              x2="60"
              y2="18"
              stroke="#fbbf24"
              strokeWidth="2"
              transform={`rotate(${deg} 60 36)`}
            />
          ))}
        </svg>
      );
    case 'temperature':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-24" aria-hidden="true">
          <rect x="53" y="12" width="14" height="36" rx="7" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="60" cy="50" r="10" fill="#ef4444" fillOpacity="0.8" stroke="#fca5a5" strokeWidth="1.5" />
          <rect x="57" y="24" width="6" height="24" rx="3" fill="#ef4444" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 72" className="w-full h-24" aria-hidden="true">
          <polygon points="24,56 36,16 96,16 84,56" fill="#0f294a" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="48" y1="16" x2="36" y2="56" stroke="#38bdf8" strokeOpacity="0.45" />
          <line x1="66" y1="16" x2="54" y2="56" stroke="#38bdf8" strokeOpacity="0.45" />
          <line x1="82" y1="16" x2="70" y2="56" stroke="#38bdf8" strokeOpacity="0.45" />
          <line x1="30" y1="36" x2="90" y2="36" stroke="#38bdf8" strokeOpacity="0.45" />
        </svg>
      );
  }
}

const HARDWARE_ITEMS = [
  {
    id: 'esp32',
    name: 'ESP32',
    role: 'Microcontroller + Wi-Fi',
    purpose: 'Acquires multi-channel ADC sensor readings and transmits JSON telemetry over Wi-Fi.',
    specs: ['Dual-core 240 MHz', '12-bit ADC', '802.11 b/g/n Wi-Fi'],
  },
  {
    id: 'voltage',
    name: 'Voltage Sensor',
    role: 'PV voltage monitoring',
    purpose: 'Tracks DC string bus voltage to detect open-circuit drops and voltage anomalies.',
    specs: ['DC Divider / Hall', '0–600 V range', 'High isolation'],
  },
  {
    id: 'current',
    name: 'Current Sensor',
    role: 'PV current monitoring',
    purpose: 'Measures continuous array output current to spot short circuits and shading losses.',
    specs: ['Hall-effect ACS/INA', '0–30 A range', 'Low insertion loss'],
  },
  {
    id: 'irradiance',
    name: 'Irradiance Sensor',
    role: 'Solar irradiance measurement',
    purpose: 'Quantifies incident solar flux (W/m²) to normalize expected PV power output.',
    specs: ['Pyranometer / PV ref', '0–1500 W/m²', 'Cosine corrected'],
  },
  {
    id: 'temperature',
    name: 'Temperature Sensor',
    role: 'Panel temperature monitoring',
    purpose: 'Monitors backsheet thermal state (°C) for temperature-compensated fault diagnosis.',
    specs: ['DS18B20 / PT100', '-40°C to +120°C', 'Thermal drift tracking'],
  },
  {
    id: 'panel',
    name: 'Solar Panel',
    role: 'Energy source',
    purpose: 'Monocrystalline / polycrystalline PV array generating DC power under variable load.',
    specs: ['PV String Array', 'DC Power Output', '5-Feature Telemetry'],
  },
];

export default function HardwareSection() {
  return (
    <section
      id="hardware"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            Edge Hardware Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
            Sensing &amp; Acquisition Components
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm sm:text-base">
            Physical instrumentation layer feeding electrical and environmental
            measurements into the PV-Guard ML pipeline.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {HARDWARE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between group hover:border-amber-500/40 transition-all"
            >
              <div>
                <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3 mb-5 flex items-center justify-center group-hover:border-cyan-500/40 transition-colors">
                  <HardwareIllustration type={item.id} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                    {item.role}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                  {item.purpose}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-1.5">
                {item.specs.map((spec) => (
                  <span
                    key={spec}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
