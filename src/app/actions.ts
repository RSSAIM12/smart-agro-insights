"use server";

import type { FieldData, PredictionData } from "@/lib/types";

// This is a mock prediction function.
// In a real application, this would involve a call to a machine learning model.
export async function getPrediction(data: FieldData): Promise<PredictionData> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  let waterStress: 'Low' | 'Medium' | 'High' = 'Low';
  let irrigation = 'Standard irrigation protocol is sufficient.';
  let fertilization = 'Soil nutrients are balanced. No immediate action needed.';
  let expectedYield = 8; // baseline yield in tons/hectare

  // Simple logic for water stress and irrigation
  if (data.rainfall < 10 && data.temperature > 30) {
    waterStress = 'High';
    irrigation = 'Critical: Increase irrigation immediately by 40% to prevent crop damage.';
    expectedYield *= 0.7;
  } else if (data.rainfall < 25 || data.temperature > 28) {
    waterStress = 'Medium';
    irrigation = 'Recommendation: Increase irrigation schedule by 20%.';
    expectedYield *= 0.9;
  }

  // Simple logic for fertilization
  if (data.soilQuality < 4) {
    fertilization = 'High Priority: Apply nutrient-rich compost and a balanced NPK fertilizer.';
    expectedYield *= 0.8;
  } else if (data.soilQuality < 6) {
    fertilization = 'Recommendation: Apply a balanced NPK fertilizer to boost nutrients.';
    expectedYield *= 0.95;
  }
  
  // NDVI influence
  if(data.ndvi < 0.5) {
      fertilization += ' NDVI is low, consider a nitrogen boost.';
      expectedYield *= 0.7;
  } else if (data.ndvi > 0.8) {
      expectedYield *= 1.1;
  }

  // Round yield
  expectedYield = Math.round(expectedYield * 100) / 100;

  return {
    expectedYield,
    waterStress,
    fertilization,
    irrigation,
  };
}
