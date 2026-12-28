import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { Info } from 'lucide-react';

// Clearly labeled simulated baseline curve for demo visualization when historical time-series API is unavailable
const SIMULATED_SERIES = [
  { time: '08:00', power: 680, voltage: 214, current: 3.18, temp: 24, irradiance: 280 },
  { time: '09:00', power: 1240, voltage: 222, current: 5.58, temp: 27, irradiance: 490 },
  { time: '10:00', power: 1790, voltage: 226, current: 7.92, temp: 30, irradiance: 680 },
  { time: '11:00', power: 2210, voltage: 229, current: 9.65, temp: 33, irradiance: 810 },
  { time: '12:00', power: 2480, voltage: 231, current: 10.74, temp: 36, irradiance: 910 },
  { time: '13:00', power: 2540, voltage: 230, current: 11.04, temp: 38, irradiance: 940 },
  { time: '14:00', power: 2360, voltage: 228, current: 10.35, temp: 37, irradiance: 870 },
  { time: '15:00', power: 1920, voltage: 225, current: 8.53, temp: 34, irradiance: 710 },
  { time: '16:00', power: 1320, voltage: 221, current: 5.97, temp: 31, irradiance: 510 },
];

const SIMULATED_SCATTER = SIMULATED_SERIES.map((d) => ({
  irradiance: d.irradiance,
  power: d.power,
}));

function ChartCard({ title, badge, children }) {
  return (
    <div className="glass-panel rounded-2xl p-5 flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          {title}
        </h3>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {badge}
        </span>
      </div>
      <div className="w-full h-56">{children}</div>
    </div>
  );
}

const TOOLTIP_STYLE = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '8px',
  fontSize: '12px',
  color: '#f8fafc',
};

export default function Charts({ prediction, sensorValues, darkMode }) {
  const axisColor = darkMode ? '#94a3b8' : '#475569';
  const gridColor = darkMode ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';

  const probData = useMemo(() => {
    if (!prediction?.probabilities) return [];
    return Object.entries(prediction.probabilities).map(([name, val]) => ({
      name,
      probability: Number((val * 100).toFixed(1)),
    }));
  }, [prediction]);

  const liveScatterPoint = useMemo(
    () => [
      {
        irradiance: Number(sensorValues?.irradiance || 0),
        power: Number(sensorValues?.power_W || 0),
      },
    ],
    [sensorValues]
  );

  return (
    <section
      id="analytics"
      className="py-20 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#080d18]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              Telemetry &amp; Model Analytics
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
              Electrical, Thermal &amp; Probability Charts
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            Time-series curves use labeled simulated demo data; Fault Probability
            uses live API output.
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Power vs Time */}
          <ChartCard title="Power vs Time (W)" badge="Simulated Demo">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SIMULATED_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="time" stroke={axisColor} fontSize={11} />
                <YAxis stroke={axisColor} fontSize={11} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="power"
                  stroke="#10b981"
                  strokeWidth={2.2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 2. Voltage vs Time */}
          <ChartCard title="Voltage vs Time (V)" badge="Simulated Demo">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SIMULATED_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="time" stroke={axisColor} fontSize={11} />
                <YAxis stroke={axisColor} fontSize={11} domain={['auto', 'auto']} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="voltage"
                  stroke="#f59e0b"
                  strokeWidth={2.2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 3. Current vs Time */}
          <ChartCard title="Current vs Time (A)" badge="Simulated Demo">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SIMULATED_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="time" stroke={axisColor} fontSize={11} />
                <YAxis stroke={axisColor} fontSize={11} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="#22d3ee"
                  strokeWidth={2.2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 4. Temperature vs Time */}
          <ChartCard title="Temperature vs Time (°C)" badge="Simulated Demo">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SIMULATED_SERIES}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="time" stroke={axisColor} fontSize={11} />
                <YAxis stroke={axisColor} fontSize={11} />
                <Tooltip contentStyle={TOOLTIP_STYLE} />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#f43f5e"
                  strokeWidth={2.2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 5. Irradiance vs Power */}
          <ChartCard title="Irradiance vs Power" badge="Simulated + Live Input">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  type="number"
                  dataKey="irradiance"
                  name="Irradiance"
                  unit=" W/m²"
                  stroke={axisColor}
                  fontSize={11}
                />
                <YAxis
                  type="number"
                  dataKey="power"
                  name="Power"
                  unit=" W"
                  stroke={axisColor}
                  fontSize={11}
                />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={TOOLTIP_STYLE} />
                <Scatter name="Simulated Baseline" data={SIMULATED_SCATTER} fill="#38bdf8" />
                <Scatter name="Current Input" data={liveScatterPoint} fill="#f59e0b" />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* 6. Fault Probability (Real API Response) */}
          <ChartCard title="Fault Probability (%)" badge="Live API Output">
            {probData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={probData} layout="vertical" margin={{ left: 10, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis type="number" domain={[0, 100]} stroke={axisColor} fontSize={11} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={96}
                    stroke={axisColor}
                    fontSize={11}
                  />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Bar dataKey="probability" radius={[0, 6, 6, 0]}>
                    {probData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={
                          entry.name === prediction.prediction
                            ? '#f59e0b'
                            : '#475569'
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-center px-4 text-xs font-mono text-slate-500 dark:text-slate-400 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
                Run &ldquo;Analyze PV System&rdquo; above to populate live class
                probabilities from /predict.
              </div>
            )}
          </ChartCard>
        </div>
      </div>
    </section>
  );
}
