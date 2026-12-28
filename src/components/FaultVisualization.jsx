import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, OctagonAlert } from 'lucide-react';

const FAULT_STATES = [
  {
    name: 'Normal',
    severity: 'Safe',
    desc: 'Array operating within expected I-V and irradiance-normalized thermal bounds.',
    color: 'emerald',
    icon: ShieldCheck,
  },
  {
    name: 'Degradation',
    severity: 'Warning',
    desc: 'Gradual efficiency decline from cell aging, EVA discoloration, or series resistance.',
    color: 'amber',
    icon: AlertTriangle,
  },
  {
    name: 'Partial Shading',
    aliases: ['shading', 'partial shading'],
    severity: 'Warning',
    desc: 'Localized irradiance obstruction causing mismatch losses and bypass diode activation.',
    color: 'amber',
    icon: AlertTriangle,
  },
  {
    name: 'Open Circuit',
    severity: 'Critical',
    desc: 'Disconnected string or broken interconnect resulting in near-zero current flow.',
    color: 'rose',
    icon: OctagonAlert,
  },
  {
    name: 'Short Circuit',
    severity: 'Critical',
    desc: 'Low-impedance fault path causing sharp voltage collapse and high fault current.',
    color: 'rose',
    icon: OctagonAlert,
  },
];

const COLOR_MAP = {
  emerald: {
    active: 'border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/10',
    badge: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
    dot: 'bg-emerald-400',
  },
  amber: {
    active: 'border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/10',
    badge: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
    dot: 'bg-amber-400',
  },
  rose: {
    active: 'border-rose-500 bg-rose-500/10 shadow-lg shadow-rose-500/10',
    badge: 'bg-rose-500/15 text-rose-500 border-rose-500/30',
    dot: 'bg-rose-400',
  },
};

export default function FaultVisualization({ prediction }) {
  const activeName = prediction?.prediction?.toLowerCase() || '';

  return (
    <section className="py-16 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400">
            Fault Classification Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2">
            Five-State PV Diagnostic Taxonomy
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm">
            When an ML prediction arrives, the corresponding fault state and
            severity indicator highlight automatically.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FAULT_STATES.map((fault) => {
            const Icon = fault.icon;
            const styles = COLOR_MAP[fault.color];
            const isActive = fault.aliases
              ? fault.aliases.includes(activeName)
              : activeName === fault.name.toLowerCase();

            return (
              <motion.div
                key={fault.name}
                animate={isActive ? { scale: 1.02 } : { scale: 1 }}
                transition={{ duration: 0.25 }}
                className={`rounded-2xl p-5 border transition-all ${
                  isActive
                    ? styles.active
                    : 'glass-panel opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Icon
                    className={`w-5 h-5 ${
                      fault.color === 'emerald'
                        ? 'text-emerald-500'
                        : fault.color === 'amber'
                        ? 'text-amber-500'
                        : 'text-rose-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2 py-0.5 rounded-full border ${styles.badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${styles.dot} ${
                        isActive ? 'animate-ping' : ''
                      }`}
                    />
                    {fault.severity}
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  {fault.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  {fault.desc}
                </p>

                {isActive && (
                  <div className="mt-3 pt-2 border-t border-current/10 text-[11px] font-mono font-semibold text-slate-900 dark:text-white">
                    ● ACTIVE PREDICTION
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
