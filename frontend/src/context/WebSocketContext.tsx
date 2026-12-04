import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AlertEvent, SensorNode, SensorStatus } from '../types';

interface WebSocketContextType {
  sensors: SensorNode[];
  alerts: AlertEvent[];
  recentTelemetry: Record<string, { time: string; value: number }[]>;
  isSimulationRunning: boolean;
  acknowledgeAlert: (alertId: string) => Promise<void>;
  updateThresholds: (sensorId: string, warningThreshold: number, criticalThreshold: number) => void;
  triggerDrill: (sensorId: string) => void;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

const demoSensors: SensorNode[] = [
  { id: 'sensor-flood-01', name: 'Karamnasa Flood Gauge A', type: 'FLOOD_WATER_LEVEL', latitude: 24.9390, longitude: 84.0210, warningThreshold: 70, criticalThreshold: 90, currentValue: 45.2, unit: 'cm', status: 'NORMAL', lastUpdated: '' },
  { id: 'sensor-flood-02', name: 'Sasaram Railway Drain Gauge', type: 'FLOOD_WATER_LEVEL', latitude: 24.9568, longitude: 84.0084, warningThreshold: 60, criticalThreshold: 85, currentValue: 58.6, unit: 'cm', status: 'NORMAL', lastUpdated: '' },
  { id: 'sensor-aqi-01', name: 'Sasaram Urban Air Monitor', type: 'AIR_QUALITY_INDEX', latitude: 24.9492, longitude: 84.0252, warningThreshold: 150, criticalThreshold: 250, currentValue: 110, unit: 'AQI', status: 'NORMAL', lastUpdated: '' },
  { id: 'sensor-aqi-02', name: 'Rohtas Road Clean Air Node', type: 'AIR_QUALITY_INDEX', latitude: 24.9651, longitude: 84.0168, warningThreshold: 100, criticalThreshold: 200, currentValue: 68, unit: 'AQI', status: 'NORMAL', lastUpdated: '' },
  { id: 'sensor-temp-01', name: 'Sasaram Heat Station', type: 'TEMPERATURE', latitude: 24.9418, longitude: 84.0035, warningThreshold: 38, criticalThreshold: 42, currentValue: 31.5, unit: '°C', status: 'NORMAL', lastUpdated: '' },
  { id: 'sensor-grid-01', name: 'Sasaram Substation 4B Load', type: 'GRID_ENERGY_LOAD', latitude: 24.9525, longitude: 84.0146, warningThreshold: 400, criticalThreshold: 480, currentValue: 320, unit: 'kW', status: 'NORMAL', lastUpdated: '' },
];

const getStatus = (value: number, warningThreshold: number, criticalThreshold: number): SensorStatus => {
  if (value >= criticalThreshold) return 'CRITICAL';
  if (value >= warningThreshold) return 'WARNING';
  return 'NORMAL';
};

const roundValue = (sensor: SensorNode, value: number) =>
  sensor.type === 'AIR_QUALITY_INDEX' || sensor.type === 'GRID_ENERGY_LOAD'
    ? Math.round(value)
    : Math.round(value * 10) / 10;

const createAlert = (sensor: SensorNode, severity: SensorStatus, value: number): AlertEvent => {
  const timestamp = new Date().toISOString();
  const thresholdValue = severity === 'CRITICAL' ? sensor.criticalThreshold : sensor.warningThreshold;

  return {
    id: `${sensor.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    sensorId: sensor.id,
    sensorName: sensor.name,
    type: sensor.type,
    severity,
    triggeredValue: value,
    thresholdValue,
    unit: sensor.unit,
    message: `${sensor.name} reached ${value} ${sensor.unit}, exceeding its ${severity.toLowerCase()} threshold.`,
    timestamp,
    acknowledged: false,
  };
};

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sensors, setSensors] = useState<SensorNode[]>(() =>
    demoSensors.map((sensor) => ({ ...sensor, lastUpdated: new Date().toISOString() }))
  );
  const [alerts, setAlerts] = useState<AlertEvent[]>([]);
  const [recentTelemetry, setRecentTelemetry] = useState<Record<string, { time: string; value: number }[]>>({});
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);
  const sensorsRef = useRef(sensors);

  const replaceSensors = (nextSensors: SensorNode[]) => {
    sensorsRef.current = nextSensors;
    setSensors(nextSensors);
  };

  useEffect(() => {
    setIsSimulationRunning(true);
    const intervalId = window.setInterval(() => {
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const generatedAlerts: AlertEvent[] = [];
      const nextSensors = sensorsRef.current.map((sensor) => {
        const variation = {
          FLOOD_WATER_LEVEL: 2.2,
          AIR_QUALITY_INDEX: 7,
          TEMPERATURE: 0.35,
          GRID_ENERGY_LOAD: 18,
        }[sensor.type];
        const value = roundValue(
          sensor,
          Math.max(0, Math.min(sensor.criticalThreshold * 1.2, sensor.currentValue + (Math.random() * 2 - 1) * variation))
        );
        const status = getStatus(value, sensor.warningThreshold, sensor.criticalThreshold);
        const updatedSensor = { ...sensor, currentValue: value, status, lastUpdated: now.toISOString() };

        if (status !== 'NORMAL' && status !== sensor.status) {
          generatedAlerts.push(createAlert(updatedSensor, status, value));
        }

        return updatedSensor;
      });

      replaceSensors(nextSensors);
      if (generatedAlerts.length > 0) {
        setAlerts((current) => [...generatedAlerts, ...current].slice(0, 50));
      }
      setRecentTelemetry((current) => {
        const updated = { ...current };
        for (const sensor of nextSensors) {
          updated[sensor.id] = [
            ...(current[sensor.id] || []).slice(-19),
            { time, value: sensor.currentValue },
          ];
        }
        return updated;
      });
    }, 2000);

    return () => {
      window.clearInterval(intervalId);
      setIsSimulationRunning(false);
    };
  }, []);

  const updateThresholds = (sensorId: string, warningThreshold: number, criticalThreshold: number) => {
    if (!Number.isFinite(warningThreshold) || !Number.isFinite(criticalThreshold) ||
        warningThreshold < 0 || criticalThreshold <= warningThreshold) {
      throw new Error('Enter valid thresholds: warning must be non-negative and lower than critical.');
    }

    const currentSensor = sensorsRef.current.find((sensor) => sensor.id === sensorId);
    if (!currentSensor) throw new Error('Sensor not found.');

    const updatedSensor = {
      ...currentSensor,
      warningThreshold,
      criticalThreshold,
      status: getStatus(currentSensor.currentValue, warningThreshold, criticalThreshold),
      lastUpdated: new Date().toISOString(),
    };
    replaceSensors(sensorsRef.current.map((sensor) => sensor.id === sensorId ? updatedSensor : sensor));

    if (updatedSensor.status !== 'NORMAL' && updatedSensor.status !== currentSensor.status) {
      setAlerts((current) => [createAlert(updatedSensor, updatedSensor.status, updatedSensor.currentValue), ...current].slice(0, 50));
    }
  };

  const triggerDrill = (sensorId: string) => {
    const sensor = sensorsRef.current.find((item) => item.id === sensorId);
    if (!sensor) throw new Error('Sensor not found.');

    const value = roundValue(sensor, sensor.criticalThreshold + Math.max(1, Math.abs(sensor.criticalThreshold) * 0.1));
    const updatedSensor = {
      ...sensor,
      currentValue: value,
      status: 'CRITICAL' as const,
      lastUpdated: new Date().toISOString(),
    };
    replaceSensors(sensorsRef.current.map((item) => item.id === sensorId ? updatedSensor : item));
    setAlerts((current) => [createAlert(updatedSensor, 'CRITICAL', value), ...current].slice(0, 50));
  };

  const acknowledgeAlert = async (alertId: string) => {
    setAlerts((current) =>
      current.map((alert) => alert.id === alertId ? { ...alert, acknowledged: true } : alert)
    );
  };

  return (
    <WebSocketContext.Provider
      value={{
        sensors,
        alerts,
        recentTelemetry,
        isSimulationRunning,
        acknowledgeAlert,
        updateThresholds,
        triggerDrill,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) throw new Error('useWebSocket must be used within a WebSocketProvider');
  return context;
};
