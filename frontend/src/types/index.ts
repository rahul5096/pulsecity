export type SensorType = 
  | 'FLOOD_WATER_LEVEL'
  | 'AIR_QUALITY_INDEX'
  | 'TEMPERATURE'
  | 'GRID_ENERGY_LOAD';

export type SensorStatus = 'NORMAL' | 'WARNING' | 'CRITICAL' | 'OFFLINE';

export interface SensorNode {
  id: string;
  name: string;
  type: SensorType;
  latitude: number;
  longitude: number;
  warningThreshold: number;
  criticalThreshold: number;
  currentValue: number;
  unit: string;
  status: SensorStatus;
  lastUpdated: string;
}

export interface TelemetryPayload {
  sensorId: string;
  type: SensorType;
  value: number;
  unit: string;
  status: SensorStatus;
  timestamp: string;
}

export interface AlertEvent {
  id: string;
  sensorId: string;
  sensorName: string;
  type: SensorType;
  severity: SensorStatus;
  triggeredValue: number;
  thresholdValue: number;
  unit: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export type UserRole = 'ROLE_ADMIN' | 'ROLE_OPERATOR';

export interface AuthUser {
  username: string;
  role: UserRole;
  token: string;
}
