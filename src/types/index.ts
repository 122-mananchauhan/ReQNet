export type IncidentSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type IncidentStatus = 
  | 'REPORTED' 
  | 'ANALYZING' 
  | 'PLANNED' 
  | 'DISPATCHED' 
  | 'EN_ROUTE' 
  | 'ON_SCENE' 
  | 'RESOLVED';

export interface TimelineEvent {
  id: string;
  time: string;
  text: string;
  status: 'done' | 'active' | 'pending';
}

export interface Incident {
  id: string;
  type: string;
  severity: IncidentSeverity;
  location: string;
  coordinates: [number, number];
  affectedCount: number;
  hazards: string[];
  status: IncidentStatus;
  reportedAt: string;
  resolvedAt?: string;
  responseTimeMinutes?: number;
  description: string;
  confidenceScore: number;
  requiredResources: ('AMBULANCE' | 'POLICE' | 'RESCUE')[];
  assignedAmbulance?: string;
  assignedPolice?: string;
  assignedRescue?: string;
  assignedHospital?: string;
  currentRouteTraffic: 'NORMAL' | 'HEAVY_CONGESTION' | 'REROUTED';
  timeline: TimelineEvent[];
}

export type UnitType = 'AMBULANCE' | 'POLICE' | 'RESCUE';
export type UnitStatus = 'AVAILABLE' | 'EN_ROUTE' | 'BUSY' | 'OFFLINE';

export interface ResponseUnit {
  id: string;
  callsign: string;
  type: UnitType;
  status: UnitStatus;
  locationName: string;
  coordinates: [number, number];
  targetCoordinates?: [number, number];
  currentIncidentId?: string;
  etaMinutes?: number;
  distanceKm?: number;
  batteryFuel: number;
  crew: string[];
  equipment: string[];
}

export type HospitalEmergencyStatus = 'AVAILABLE' | 'HIGH_LOAD' | 'UNAVAILABLE';

export interface Hospital {
  id: string;
  name: string;
  coordinates: [number, number];
  emergencyStatus: HospitalEmergencyStatus;
  icuBedsAvailable: number;
  totalIcuBeds: number;
  traumaCenterAvailable: boolean;
  burnUnitAvailable: boolean;
  surgicalTheaters: number;
  etaMinutes: number;
  distanceKm: number;
  contactPhone: string;
  divertReason?: string;
}

export interface AppNotification {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  type: 'CRITICAL' | 'WARNING' | 'INFO' | 'SUCCESS';
  incidentId?: string;
  read: boolean;
}

export interface ActivityItem {
  id: string;
  time: string;
  message: string;
  type: 'info' | 'alert' | 'dispatch' | 'system';
}

export type ActiveScreen = 
  | 'command-center'
  | 'report-emergency'
  | 'ai-analysis'
  | 'response-plan'
  | 'live-response'
  | 'active-incidents'
  | 'response-units'
  | 'hospitals'
  | 'history'
  | 'analytics'
  | 'settings';
