export interface PrintRecord {
  date: string;
  user_type: string;
  department: string;
  pages_per_sheet: number;
  total_pages: number;
  copies: number;
  sheet_used: number;
}

export interface DashboardStats {
  totalSheets: number;
  totalRequests: number;
  totalPages: number;
  savedSheets: number; // Estimate based on pages_per_sheet > 1
  estimatedCost: number; // Financial impact
  treesSaved: number; // Environmental impact
  co2Saved: number; // kg of CO2
  waterSaved: number; // Liters of water
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface TrendPoint {
  date: string;
  sheets: number;
}