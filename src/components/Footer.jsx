import React from 'react';
import { ArrowUpRight, Cpu, Zap } from 'lucide-react';
import { API_BASE_URL } from '../services/api';

const TECH_STACK = [
  'React 18',
  'Vite',
  'Tailwind CSS',
  'Three.js / R3F',
  'Framer Motion',
  'Recharts',
  'FastAPI',
  'Scikit-Learn Random Forest',
  'ESP32 Edge IoT',
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#060911]"
    >
      {/* Technology Stack & Final CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="glass-panel rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-600 dark:text-amber-400">
              <Cpu className="w-4 h-4" aria-hidden="true" />
              RESEARCH &amp; ENGINEERING PROTOTYPE
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Ready to Test Live Solar PV Fault Diagnostics?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Adjust electrical and irradiance parameters in the AI Monitor to
              query the production Random Forest model in real time.
            </p>
          </div>
          <a
            href="#monitor"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors shrink-0"
          >
            Open AI Monitor
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Tech Stack Pills */}
        <div>
          <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4">
            Technology Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span>
              <strong className="text-slate-800 dark:text-slate-200">
                PV-Guard
              </strong>{' '}
              — Edge AI Enabled Fault Detection in Solar PV Systems
            </span>
          </div>
          <div className="font-mono">
            ML API:{' '}
            <a
              href={API_BASE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-amber-600 dark:text-amber-400 hover:underline"
            >
              {API_BASE_URL}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
