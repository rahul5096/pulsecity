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
    <div className="relative w-full h-[520px] rounded-xl overflow-hidden border border-darkborder shadow-2xl bg-darkcard">
      <div className="absolute top-3 left-3 z-[1000] bg-darkbg/90 backdrop-blur-md px-4 py-2 rounded-lg border border-darkborder flex items-center gap-3">
        <span className="text-xs font-semibold text-slate-300">LIVE SENSOR NODES</span>
        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Normal</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Warning</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span> Critical</span>
        </div>
      </div>

      <MapContainer
        center={[19.0760, 72.8777]} // Mumbai Metro Region Coordinates
        zoom={11}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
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
