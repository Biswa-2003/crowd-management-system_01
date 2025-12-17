export type Trend = "up" | "down";

export interface Metric {
  label: string;
  value: string | number;
  change?: number; // optional
  trend?: Trend;   // optional
  subLabel?: string;
}

export interface DashboardMetrics {
  dwellTime: number;
  footfall: number;
  liveOccupancy: number;
}

export interface OccupancyPoint {
  time: string;
  count: number;
}

export interface DemographicsData {
  male: number;
  female: number;
  history: { time: string; male: number; female: number }[];
}

export interface CrowdEntry {
  id: string;
  visitorName: string;
  gender: "Male" | "Female";
  entryTime: string;
  exitTime: string;
  dwellTime: string;
}

export interface EntryExitRecord {
  id: string;
  visitorName: string;
  gender: "Male" | "Female";
  entryTime: string;
  exitTime?: string;
  dwellTime?: string;
}

export interface OccupancyData {
  time: string;
  count: number;
}
