import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { SensorNode, AlertEvent, TelemetryPayload } from '../types';
import axios from 'axios';

interface WebSocketContextType {
  sensors: SensorNode[];
  alerts: AlertEvent[];
  recentTelemetry: Record<string, { time: string; value: number }[]>;
  isConnected: boolean;
  acknowledgeAlert: (alertId: string) => Promise<void>;
  refreshSensors: () => Promise<void>;
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sensors, setSensors] = useState<SensorNode[]>([]);
  const [alerts, setAlerts] = useState<AlertEvent[]>([]);
  const [recentTelemetry, setRecentTelemetry] = useState<Record<string, { time: string; value: number }[]>>({});
  const [isConnected, setIsConnected] = useState(false);
  const stompClientRef = useRef<Client | null>(null);

  const fetchInitialData = async () => {
    try {
      const [sensorsRes, alertsRes] = await Promise.all([
        axios.get<SensorNode[]>('/api/sensors'),
        axios.get<AlertEvent[]>('/api/alerts?limit=25'),
      ]);
      setSensors(sensorsRes.data);
      setAlerts(alertsRes.data);
    } catch (err) {
      console.error('Failed to load initial sensor data', err);
    }
  };

  useEffect(() => {
    fetchInitialData();

    // Setup STOMP WebSocket Client with SockJS fallback
    const socket = new SockJS('http://localhost:8080/ws-pulsecity');
    const client = new Client({
      webSocketFactory: () => socket as any,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      debug: (msg) => {
        // console.log('[STOMP]', msg);
      },
      onConnect: () => {
        setIsConnected(true);

        // 1. Subscribe to Live Telemetry Stream
        client.subscribe('/topic/telemetry', (message) => {
          if (message.body) {
            const telemetry: TelemetryPayload = JSON.parse(message.body);

            // Update sensor live values
            setSensors((prev) =>
              prev.map((s) =>
                s.id === telemetry.sensorId
                  ? { ...s, currentValue: telemetry.value, status: telemetry.status, lastUpdated: telemetry.timestamp }
                  : s
              )
            );

            // Update time-series buffer
            const timeStr = new Date(telemetry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setRecentTelemetry((prev) => {
              const currentHistory = prev[telemetry.sensorId] || [];
              const updatedHistory = [...currentHistory.slice(-14), { time: timeStr, value: telemetry.value }];
              return { ...prev, [telemetry.sensorId]: updatedHistory };
            });
          }
        });

        // 2. Subscribe to Alert Notifications
        client.subscribe('/topic/alerts', (message) => {
          if (message.body) {
            const newAlert: AlertEvent = JSON.parse(message.body);
            setAlerts((prev) => [newAlert, ...prev.slice(0, 49)]);
          }
        });
      },
      onDisconnect: () => {
        setIsConnected(false);
      },
      onStompError: (frame) => {
        console.error('STOMP Error:', frame.headers['message']);
      },
    });

    client.activate();
    stompClientRef.current = client;

    return () => {
      client.deactivate();
    };
  }, []);

  const acknowledgeAlert = async (alertId: string) => {
    try {
      const auth = localStorage.getItem('pulsecity_auth');
      const token = auth ? JSON.parse(auth).token : '';
      await axios.post(`/api/alerts/${alertId}/ack`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAlerts((prev) =>
        prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a))
      );
    } catch (err) {
      console.error('Error acknowledging alert', err);
    }
  };

  return (
    <WebSocketContext.Provider
      value={{
        sensors,
        alerts,
        recentTelemetry,
        isConnected,
        acknowledgeAlert,
        refreshSensors: fetchInitialData,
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
