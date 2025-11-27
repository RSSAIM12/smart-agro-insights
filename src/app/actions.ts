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

  // Adjust yield based on crop type
  switch (data.cropType.toLowerCase()) {
    case 'maïs':
      expectedYield = 10;
      break;
    case 'blé':
      expectedYield = 7;
      break;
    case 'pomme de terre':
      expectedYield = 40;
      break;
    case 'tomate':
      expectedYield = 50;
      break;
  }

  // Logic for water stress and irrigation
  if (data.rainfall < 10 && data.temperature > 30 && !data.irrigationAvailable) {
    waterStress = 'High';
    irrigation = 'Critical: Increase irrigation immediately by 40% to prevent crop damage. Consider alternative water sources.';
    expectedYield *= 0.6;
  } else if ((data.rainfall < 25 || data.temperature > 28) && !data.irrigationAvailable) {
    waterStress = 'Medium';
    irrigation = 'Recommendation: Increase irrigation schedule by 20% if possible.';
    expectedYield *= 0.85;
  } else if (data.irrigationAvailable) {
    irrigation = 'Irrigation is available. Use as needed to supplement rainfall based on soil moisture monitoring.'
    if (waterStress === 'High') expectedYield *= 0.8;
    else if (waterStress === 'Medium') expectedYield *= 0.95;
  }

  // Logic for fertilization based on soil type and recent fertilization
  if (data.soilType === 'sableux' && !data.recentFertilization) {
    fertilization = 'High Priority: Sandy soil requires frequent fertilization. Apply nutrient-rich compost and a balanced NPK fertilizer.';
    expectedYield *= 0.8;
  } else if (data.soilQuality < 5 && !data.recentFertilization) {
    fertilization = 'Recommendation: Apply a balanced NPK fertilizer to boost nutrients.';
    expectedYield *= 0.9;
  } else if (data.recentFertilization) {
    fertilization = 'Recent fertilization detected. Monitor nutrient levels before applying more.'
  }

  // Visual state impact
  switch(data.visualState) {
      case 'Mauvais':
          expectedYield *= 0.6;
          fertilization += ' Plants are in poor condition, investigate for pests or diseases immediately.';
          break;
      case 'Moyen':
          expectedYield *= 0.85;
          break;
      case 'Bon':
          expectedYield *= 1.05;
          break;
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
