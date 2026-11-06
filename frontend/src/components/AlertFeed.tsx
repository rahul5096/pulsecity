import React from 'react';
import { useWebSocket } from '../context/WebSocketContext';
import { useAuth } from '../context/AuthContext';
import { AlertTriangle, CheckCircle, Bell, ShieldAlert } from 'lucide-react';

export const AlertFeed: React.FC = () => {
  const { alerts, acknowledgeAlert } = useWebSocket();
  const { isOperator } = useAuth();

  return (
    <div className="bg-darkcard border border-darkborder rounded-xl p-5 shadow-xl flex flex-col h-full">
      <div className="flex items-center justify-between pb-3 border-b border-darkborder mb-3">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-amber-400" />
          <h3 className="font-semibold text-slate-100">Live Incident & Alert Dispatch</h3>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-darkbg border border-darkborder text-slate-400">
          {alerts.length} Incidents
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 max-h-[460px]">
        {alerts.length === 0 ? (
          <div className="h-40 flex flex-col items-center justify-center text-slate-500 text-xs">
            <CheckCircle className="w-8 h-8 text-emerald-500/50 mb-2" />
            No threshold breaches detected. All systems nominal.
          </div>
        ) : (
          alerts.map((alert) => {
            const isCritical = alert.severity === 'CRITICAL';
            return (
              <div
                key={alert.id}
                className={`p-3 rounded-lg border transition ${
                  alert.acknowledged
                    ? 'bg-darkbg/40 border-darkborder/50 opacity-60'
                    : isCritical
                    ? 'bg-red-950/20 border-red-800/60 shadow-sm'
                    : 'bg-amber-950/20 border-amber-800/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    {isCritical ? (
                      <ShieldAlert className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider ${
                          isCritical ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {alert.severity}
                        </span>
                        <span className="text-xs font-medium text-slate-200">{alert.sensorName}</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-snug">{alert.message}</p>
                      <span className="text-[10px] text-slate-500 mt-1.5 block font-mono">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>

                  {isOperator && !alert.acknowledged && (
                    <button
                      onClick={() => acknowledgeAlert(alert.id)}
                      className="shrink-0 text-[11px] font-medium px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
                    >
                      Acknowledge
                    </button>
                  )}
                  {alert.acknowledged && (
                    <span className="shrink-0 text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                      <CheckCircle className="w-3 h-3" /> Ack
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
