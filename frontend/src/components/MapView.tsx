import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Circle } from 'react-leaflet';
import { useWebSocket } from '../context/WebSocketContext';
import { SensorNode } from '../types';
import { Waves, Wind, Thermometer, Zap, AlertTriangle } from 'lucide-react';

export const MapView: React.FC<{ onSelectSensor: (sensor: SensorNode) => void }> = ({ onSelectSensor }) => {
  const { sensors } = useWebSocket();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CRITICAL': return '#EF4444'; // Red
      case 'WARNING': return '#F59E0B';  // Amber
      case 'NORMAL': return '#10B981';   // Emerald
      default: return '#6B7280';         // Gray
    }
  };

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'FLOOD_WATER_LEVEL': return <Waves className="w-4 h-4 text-cyan-400" />;
      case 'AIR_QUALITY_INDEX': return <Wind className="w-4 h-4 text-emerald-400" />;
      case 'TEMPERATURE': return <Thermometer className="w-4 h-4 text-orange-400" />;
      case 'GRID_ENERGY_LOAD': return <Zap className="w-4 h-4 text-amber-400" />;
      default: return null;
    }
  };

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-darkborder bg-darkcard shadow-2xl sm:h-[460px] lg:h-[520px]">
      <div className="absolute left-3 top-3 z-[1000] flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-lg border border-darkborder bg-darkbg/90 px-3 py-2 backdrop-blur-md">
        <span className="text-xs font-semibold text-slate-300">SIMULATED SENSOR NODES</span>
        <div className="hidden items-center gap-2 text-[11px] sm:flex">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Normal</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Warning</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span> Critical</span>
        </div>
      </div>

      <MapContainer
        center={[24.9525, 84.0146]} // Sasaram, Bihar
        zoom={11}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          noWrap={true}
        />

        {sensors.map((sensor) => {
          const color = getStatusColor(sensor.status);
          const isCritical = sensor.status === 'CRITICAL';

          return (
            <React.Fragment key={sensor.id}>
              {/* Pulsating danger radius for critical alert sensors */}
              {isCritical && (
                <Circle
                  center={[sensor.latitude, sensor.longitude]}
                  radius={1200}
                  pathOptions={{
                    color: '#EF4444',
                    fillColor: '#EF4444',
                    fillOpacity: 0.18,
                    weight: 1.5,
                    dashArray: '4, 4',
                  }}
                />
              )}

              <CircleMarker
                center={[sensor.latitude, sensor.longitude]}
                radius={isCritical ? 12 : 9}
                pathOptions={{
                  color: '#FFFFFF',
                  weight: 1.5,
                  fillColor: color,
                  fillOpacity: 0.9,
                }}
                eventHandlers={{
                  click: () => onSelectSensor(sensor),
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-1 min-w-[180px] text-slate-900">
                    <div className="flex items-center gap-2 mb-1">
                      {getSensorIcon(sensor.type)}
                      <h4 className="font-bold text-sm text-slate-800 leading-tight">{sensor.name}</h4>
                    </div>
                    <div className="text-xs text-slate-600 space-y-0.5">
                      <p>Reading: <strong className="text-slate-900">{sensor.currentValue} {sensor.unit}</strong></p>
                      <p>Status: <span className="font-semibold uppercase" style={{ color }}>{sensor.status}</span></p>
                      <p>Critical Threshold: {sensor.criticalThreshold} {sensor.unit}</p>
                    </div>
                    <button
                      onClick={() => onSelectSensor(sensor)}
                      className="mt-2 w-full text-xs font-medium py-1 px-2 bg-slate-800 text-white rounded hover:bg-slate-700 transition"
                    >
                      View Live Chart
                    </button>
                  </div>
                </Popup>
              </CircleMarker>
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
};
