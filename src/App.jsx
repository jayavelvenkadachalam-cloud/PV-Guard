import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import SystemArchitecture from './components/SystemArchitecture';
import HardwareSection from './components/HardwareSection';
import MetricsDashboard from './components/MetricsDashboard';
import SensorInput from './components/SensorInput';
import ProcessingAnimation from './components/ProcessingAnimation';
import PredictionPanel from './components/PredictionPanel';
import FaultVisualization from './components/FaultVisualization';
import Footer from './components/Footer';
import { usePrediction } from './hooks/usePrediction';
import { checkApiHealth } from './services/api';

const Charts = lazy(() => import('./components/Charts'));

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [apiOnline, setApiOnline] = useState(null);

  const {
    sensorValues,
    setSensorValues,
    updateSensor,
    fieldErrors,
    prediction,
    loading,
    activeStepIndex,
    error,
    statusMessage,
    analyze,
  } = usePrediction();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    let mounted = true;
    checkApiHealth().then((res) => {
      if (mounted) setApiOnline(res.online);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#060911] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((d) => !d)}
      />

      <main className="flex-1">
        <Hero sensorValues={sensorValues} apiOnline={apiOnline} />

        <ProblemSolution />

        <SystemArchitecture />

        <HardwareSection />

        {/* Live AI Monitoring & Prediction Section */}
        <section
          id="monitor"
          className="py-20 border-t border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400">
                Live AI Monitor
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                Real-Time PV Diagnostics &amp; ML Inference
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
                Monitor five electrical and environmental parameters and run
                real-time fault classification against the PV-Guard FastAPI
                model.
              </p>
            </div>

            {/* 5 Animated Metric Cards */}
            <MetricsDashboard sensorValues={sensorValues} />

            {/* Sensor Input + AI Prediction */}
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <SensorInput
                  sensorValues={sensorValues}
                  onChange={updateSensor}
                  onReset={setSensorValues}
                  onAnalyze={analyze}
                  fieldErrors={fieldErrors}
                  loading={loading}
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <ProcessingAnimation
                  loading={loading}
                  activeStepIndex={activeStepIndex}
                />
                <PredictionPanel
                  prediction={prediction}
                  loading={loading}
                  error={error}
                  statusMessage={statusMessage}
                />
              </div>
            </div>
          </div>
        </section>

        <FaultVisualization prediction={prediction} />

        <Suspense
          fallback={
            <div className="py-16 text-center text-sm font-mono text-slate-500">
              Loading analytics charts...
            </div>
          }
        >
          <Charts
            prediction={prediction}
            sensorValues={sensorValues}
            darkMode={darkMode}
          />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
