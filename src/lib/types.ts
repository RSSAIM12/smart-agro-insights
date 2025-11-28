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
  // New detailed metrics
  soil_moisture: number; // Renamed for consistency with model
  solar_radiation: number;
};

export type SuitabilityDecision = 'Suitable' | 'Not Suitable';

export type PredictionData = {
  suitability: SuitabilityDecision;
  recommendations: string[];
  yieldCategory: string;
  weatherRisks: string[];
  correctiveActions: string[];
  // Raw model outputs for potential detailed view
  raw: {
    isAgricultural: boolean;
    yieldValue: number;
    droughtLevel: number; // 0:None, 1:Medium, 2:High
    vegHealth: number; // 0:Poor, 1:Medium, 2:Good
    anomaly: boolean;
  },
  // Added from other model outputs that were missing
  expectedYield: number;
  waterStress: 'High' | 'Medium' | 'Low';
};


export type HistoricalDataPoint = {
  timestamp: string;
  temperature: number;
  humidity: number;
  rainfall: number;
  expectedYield: number;
};
