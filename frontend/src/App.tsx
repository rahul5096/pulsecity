import React, { useState } from 'react';
import { useWebSocket } from './context/WebSocketContext';
import { useAuth } from './context/AuthContext';
import { MapView } from './components/MapView';
import { TelemetryCharts } from './components/TelemetryCharts';
import { AlertFeed } from './components/AlertFeed';
import { AdminControlModal } from './components/AdminControlModal';
import { LoginModal } from './components/LoginModal';
import { SensorNode } from './types';
import { Activity, Shield, LogOut, Radio, Droplets, Wind, Thermometer, Zap, Settings } from 'lucide-react';

export const App: React.FC = () => {
  const { sensors, isConnected } = useWebSocket();
  const { user, logout, isAdmin } = useAuth();
  const [selectedSensor, setSelectedSensor] = useState<SensorNode | null>(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Quick stats
  const criticalCount = sensors.filter((s) => s.status === 'CRITICAL').length;
  const warningCount = sensors.filter((s) => s.status === 'WARNING').length;

  return (
    <div className="min-h-screen bg-darkbg text-slate-100 flex flex-col">
      {/* Top Navigation Bar */}
      <header className="border-b border-darkborder bg-darkcard/80 backdrop-blur-md sticky top-0 z-[1500] px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-cyan-400 bg-clip-text text-transparent">
                PulseCity
              </h1>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800 text-cyan-300 font-semibold">
                IoT Stream Engine
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Real-Time Environmental & Smart-City Disaster Grid</p>
          </div>
        </div>

        {/* Live System Health & Auth Badges */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-darkbg border border-darkborder text-xs font-mono">
            <span className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-slate-300">{isConnected ? 'STOMP CONNECTED' : 'OFFLINE'}</span>
          </div>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-darkbg border border-darkborder text-xs font-mono">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-slate-200">{user.username}</span>
                <span className="text-[10px] text-cyan-400 font-bold">[{user.role.replace('ROLE_', '')}]</span>
              </div>

              {isAdmin && (
                <button
                  onClick={() => setIsAdminModalOpen(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/80 text-cyan-300 hover:bg-cyan-900/60 text-xs font-semibold transition"
                >
                  <Settings className="w-3.5 h-3.5" /> Controls
                </button>
              )}

              <button
                onClick={logout}
                className="p-1.5 rounded-lg bg-darkbg hover:bg-darkborder text-slate-400 hover:text-white transition"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition shadow-md shadow-cyan-600/20"
            >
              Sign In (RBAC)
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-6 space-y-6 max-w-[1600px] w-full mx-auto">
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
              <h4 className="text-lg font-bold font-mono text-emerald-400 mt-1">WebSocket / STOMP</h4>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-400">
              <Radio className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Core Layout: Map + Real-Time Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MapView onSelectSensor={(s) => setSelectedSensor(s)} />
            <TelemetryCharts selectedSensor={selectedSensor} />
          </div>

          <div className="lg:col-span-1">
            <AlertFeed />
          </div>
        </div>
      </main>

      {/* Modals */}
      <AdminControlModal isOpen={isAdminModalOpen} onClose={() => setIsAdminModalOpen(false)} />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
};
