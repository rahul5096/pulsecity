import React, { useState } from 'react';
import { useWebSocket } from './context/WebSocketContext';
import { MapView } from './components/MapView';
import { TelemetryCharts } from './components/TelemetryCharts';
import { AlertFeed } from './components/AlertFeed';
import { WeatherPanel } from './components/WeatherPanel';
import { SensorNode } from './types';
import { Activity, Radio, Droplets, Wind } from 'lucide-react';

export const App: React.FC = () => {
  const { sensors, isSimulationRunning } = useWebSocket();
  const [selectedSensor, setSelectedSensor] = useState<SensorNode | null>(null);

  // Quick stats
  const criticalCount = sensors.filter((s) => s.status === 'CRITICAL').length;
  const warningCount = sensors.filter((s) => s.status === 'WARNING').length;

  return (
    <div className="min-h-screen bg-darkbg text-slate-100 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-[1500] flex items-center justify-between gap-3 border-b border-darkborder bg-darkcard/90 px-4 py-3 backdrop-blur-md lg:px-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-lg font-extrabold tracking-tight text-transparent sm:text-xl">
                PulseCity
              </h1>
              <span className="hidden rounded border border-cyan-800 bg-cyan-950/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 sm:inline">
                IoT Stream Engine
              </span>
            </div>
            <p className="hidden text-[11px] text-slate-400 sm:block">Sasaram Environmental & Smart-City Monitoring Grid</p>
          </div>
        </div>

        {/* Live System Health */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-2 rounded-lg border border-darkborder bg-darkbg px-3 py-1.5 font-mono text-xs md:flex">
            <span className={`h-2.5 w-2.5 rounded-full ${isSimulationRunning ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-slate-300">{isSimulationRunning ? 'SIMULATION' : 'STOPPED'}</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-4 p-3 sm:space-y-6 sm:p-5 lg:p-6">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-darkcard border border-darkborder flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-slate-400">Total Active Nodes</span>
              <h4 className="text-2xl font-bold font-mono text-slate-100 mt-1">{sensors.length}</h4>
            </div>
            <div className="p-2.5 rounded-xl bg-darkbg border border-darkborder text-cyan-400">
              <Activity className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-darkcard border border-darkborder flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-slate-400">Critical Flood / Hazard Warnings</span>
              <h4 className={`text-2xl font-bold font-mono mt-1 ${criticalCount > 0 ? 'text-red-400 animate-pulse' : 'text-slate-100'}`}>
                {criticalCount}
              </h4>
            </div>
            <div className="p-2.5 rounded-xl bg-red-950/40 border border-red-800/40 text-red-400">
              <Droplets className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-darkcard border border-darkborder flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-slate-400">Advisory Alerts</span>
              <h4 className="text-2xl font-bold font-mono text-amber-400 mt-1">{warningCount}</h4>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-800/40 text-amber-400">
              <Wind className="w-5 h-5" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-darkcard border border-darkborder flex items-center justify-between">
            <div>
              <span className="text-xs font-medium text-slate-400">Stream Protocol</span>
              <h4 className={`text-lg font-bold font-mono mt-1 ${isSimulationRunning ? 'text-emerald-400' : 'text-sky-400'}`}>
                {isSimulationRunning ? 'Browser Simulator' : 'Simulation Paused'}
              </h4>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-400">
              <Radio className="w-5 h-5" />
            </div>
          </div>
        </div>

        <WeatherPanel />

        {/* Core Layout: Map + Real-Time Feed */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
          <div className="space-y-4 lg:col-span-2 lg:space-y-6">
            <MapView onSelectSensor={(s) => setSelectedSensor(s)} />
            <TelemetryCharts selectedSensor={selectedSensor} />
          </div>

          <div className="lg:col-span-1">
            <AlertFeed />
          </div>
        </div>
      </main>

    </div>
  );
};
