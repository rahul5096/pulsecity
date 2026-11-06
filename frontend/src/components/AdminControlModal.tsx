import React, { useState } from 'react';
import { useWebSocket } from '../context/WebSocketContext';
import { useAuth } from '../context/AuthContext';
import { Sliders, Flame, RefreshCw, X } from 'lucide-react';
import axios from 'axios';

export const AdminControlModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { sensors, refreshSensors } = useWebSocket();
  const { user } = useAuth();
  const [selectedSensorId, setSelectedSensorId] = useState(sensors[0]?.id || '');
  const [warningThreshold, setWarningThreshold] = useState<number>(70);
  const [criticalThreshold, setCriticalThreshold] = useState<number>(90);
  const [loading, setLoading] = useState(false);
  const [drillSuccess, setDrillSuccess] = useState('');

  if (!isOpen) return null;

  const currentSensor = sensors.find((s) => s.id === selectedSensorId) || sensors[0];

  const handleUpdateThresholds = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSensor) return;
    setLoading(true);

    try {
      await axios.put(`/api/sensors/${currentSensor.id}`, {
        ...currentSensor,
        warningThreshold: Number(warningThreshold),
        criticalThreshold: Number(criticalThreshold),
      }, {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      await refreshSensors();
      setDrillSuccess(`Updated thresholds for ${currentSensor.name}`);
      setTimeout(() => setDrillSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerEmergencyDrill = async () => {
    if (!currentSensor) return;
    try {
      await axios.post(`/api/simulation/drill/${currentSensor.id}`, {}, {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      setDrillSuccess(`Emergency Drill Surge Dispatched to ${currentSensor.name}!`);
      setTimeout(() => setDrillSuccess(''), 3500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-darkcard border border-darkborder rounded-2xl w-full max-w-lg p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-darkborder transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 rounded-lg bg-red-950/60 border border-red-800/40 text-red-400">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-100">Admin Control Center</h3>
            <p className="text-xs text-slate-400">Configure Rule Engine & Inject Disaster Drills</p>
          </div>
        </div>

        {drillSuccess && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/60 text-emerald-400 text-xs flex items-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin" /> {drillSuccess}
          </div>
        )}

        <form onSubmit={handleUpdateThresholds} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Target Sensor Node</label>
            <select
              value={selectedSensorId}
              onChange={(e) => {
                setSelectedSensorId(e.target.value);
                const s = sensors.find((x) => x.id === e.target.value);
                if (s) {
                  setWarningThreshold(s.warningThreshold);
                  setCriticalThreshold(s.criticalThreshold);
                }
              }}
              className="w-full bg-darkbg border border-darkborder rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              {sensors.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.type} - Current: {s.currentValue} {s.unit})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Warning Threshold ({currentSensor?.unit})</label>
              <input
                type="number"
                step="any"
                value={warningThreshold}
                onChange={(e) => setWarningThreshold(Number(e.target.value))}
                className="w-full bg-darkbg border border-darkborder rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Critical Threshold ({currentSensor?.unit})</label>
              <input
                type="number"
                step="any"
                value={criticalThreshold}
                onChange={(e) => setCriticalThreshold(Number(e.target.value))}
                className="w-full bg-darkbg border border-darkborder rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-red-500 font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2"
          >
            Update Thresholds
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-darkborder">
          <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Simulated Disaster Drill Injection</h4>
          <p className="text-xs text-slate-400 mb-3">
            Forces a sudden surge exceeding critical limits to verify real-time alert dispatching and WebSocket broadcasts.
          </p>
          <button
            onClick={handleTriggerEmergencyDrill}
            className="w-full py-2.5 px-4 bg-red-950/40 hover:bg-red-900/60 border border-red-800/80 text-red-300 rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2"
          >
            <Flame className="w-4 h-4 text-red-400" /> Inject Emergency Flood/Hazard Spike
          </button>
        </div>
      </div>
    </div>
  );
};
