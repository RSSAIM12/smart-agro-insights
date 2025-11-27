export type FieldData = {
  surface: number;
  cropType: string;
  sowingDate: Date;
  soilType: string;
  irrigationAvailable: boolean;
  recentFertilization: boolean;
  visualState: string;
  location: string;
  // Technical data will be fetched automatically
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  ndvi: number;
  soilQuality: number;
};

export type PredictionData = {
  expectedYield: number; // in tons/hectare
  waterStress: 'Low' | 'Medium' | 'High';
  fertilization: string; // e.g., 'Apply Nitrogen-rich fertilizer'
  irrigation: string; // e.g., 'Increase watering frequency'
};

export type HistoricalDataPoint = {
  timestamp: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  expectedYield: number;
};
