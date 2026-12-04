import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useWebSocket } from '../context/WebSocketContext';
import { SensorNode } from '../types';
import { Activity } from 'lucide-react';

export const TelemetryCharts: React.FC<{ selectedSensor: SensorNode | null }> = ({ selectedSensor }) => {
  const { recentTelemetry, sensors, isSimulationRunning } = useWebSocket();

  const activeSensor = selectedSensor || sensors[0];
  const history = (activeSensor && recentTelemetry[activeSensor.id]) || [];

  if (!activeSensor) {
    return (
      <div className="h-64 flex items-center justify-center border border-darkborder rounded-xl bg-darkcard text-slate-500">
        Loading sensor telemetry...
      </div>
    );
  }

  return (
    <div className="bg-darkcard border border-darkborder rounded-xl p-5 shadow-xl">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/40 text-cyan-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100">{activeSensor.name}</h3>
            <p className="text-xs text-slate-400">{isSimulationRunning ? 'Simulated' : 'Sensor'} Time-Series Telemetry ({activeSensor.unit})</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-[10px] sm:flex sm:items-center sm:gap-4 sm:text-xs">
          <div className="bg-darkbg px-3 py-1.5 rounded-lg border border-darkborder">
            <span className="text-slate-400 mr-2">Current:</span>
            <span className="text-cyan-400 font-bold">{activeSensor.currentValue} {activeSensor.unit}</span>
          </div>
          <div className="bg-darkbg px-3 py-1.5 rounded-lg border border-darkborder">
            <span className="text-slate-400 mr-2">Warning:</span>
            <span className="text-amber-400 font-bold">{activeSensor.warningThreshold} {activeSensor.unit}</span>
          </div>
          <div className="bg-darkbg px-3 py-1.5 rounded-lg border border-darkborder">
            <span className="text-slate-400 mr-2">Critical:</span>
            <span className="text-red-400 font-bold">{activeSensor.criticalThreshold} {activeSensor.unit}</span>
          </div>
        </div>
      </div>

      <div className="h-52 w-full sm:h-56">
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
              <XAxis dataKey="time" stroke="#6B7280" fontSize={11} tickLine={false} />
              <YAxis stroke="#6B7280" fontSize={11} domain={['dataMin - 5', 'dataMax + 5']} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', color: '#F3F4F6' }}
                itemStyle={{ color: '#38BDF8' }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#38BDF8"
                strokeWidth={2.5}
                dot={{ fill: '#0284C7', r: 3 }}
                activeDot={{ r: 6, fill: '#38BDF8' }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-xs text-slate-500">
            Browser simulation will add telemetry readings shortly.
          </div>
        )}
      </div>
    </div>
  );
};
