
"use server";

import type { FieldData, PredictionData, SuitabilityDecision } from "@/lib/types";

// This function simulates the logic from the provided Python machine learning models.
export async function getPrediction(data: FieldData): Promise<PredictionData> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // --- Model Inputs ---
  const { 
    temperature, 
    soil_moisture, 
    ndvi,
    rainfall,
    solar_radiation,
    soilType,
    cropType,
    visualState
  } = data;

  // --- Model 0: Zone agricole (classification binaire) ---
  const isAgricultural = ndvi > 0.12 && soil_moisture > 30;

  // --- Model 3: Santé de la végétation (3 classes) ---
  let vegHealth: number;
  if (ndvi < 0.1) vegHealth = 0; // Poor
  else if (ndvi < 0.3) vegHealth = 1; // Medium
  else vegHealth = 2; // Good

  // --- Model 2: Niveau de sécheresse (3 classes) ---
  let droughtLevel: number;
  if (soil_moisture > 35) droughtLevel = 0; // None
  else if (soil_moisture > 20) droughtLevel = 1; // Medium
  else droughtLevel = 2; // High

  // --- Model 4: Détection précoce d’anomalies (0/1) ---
  const anomaly = temperature > 42 || soil_moisture < 15 || (rainfall < 1 && solar_radiation > 270);
  
  // --- Model 1: Rendement agricole (régression) ---
  let yieldValue = (ndvi * 500 + soil_moisture * 10 + Math.random() * 40 - 20);
  if (anomaly) yieldValue *= 0.5;
  if (droughtLevel === 2) yieldValue *= 0.6;
  if (vegHealth === 0) yieldValue *= 0.7;
  yieldValue = Math.max(0, yieldValue);


  // --- Smart Crop-Suitability Check ---
  let suitability: SuitabilityDecision = 'Suitable';
  const correctiveActions: string[] = [];

  // Temperature suitability
  if (temperature > 38 || temperature < 5) {
    suitability = 'Not Suitable';
    correctiveActions.push("Temperature is outside optimal range. Consider a different crop or planting time.");
  }
  // Soil compatibility
  if (soilType === 'sableux' && cropType === 'maïs') {
    suitability = 'Not Suitable';
    correctiveActions.push("Sandy soil is not ideal for corn. Requires significant amendment.");
  }
  if (soilType === 'argileux' && cropType === 'pomme de terre') {
     suitability = 'Not Suitable';
     correctiveActions.push("Clay soil can hinder potato growth. Ensure proper drainage.");
  }
  // Historical performance check (mock)
  if (data.location.toLowerCase().includes('casablanca') && cropType === 'blé') {
     // Assume wheat has poor historical performance in this mock
  }

  if (visualState === 'Mauvais' || vegHealth === 0) {
      suitability = 'Not Suitable';
      correctiveActions.push("Current vegetation health is poor. Address existing issues before new planting.");
  }

  if (anomaly) {
      suitability = 'Not Suitable';
      correctiveActions.push("Anomaly detected (e.g., extreme heat, low moisture). Corrective action needed immediately.");
  }


  // --- Model 5: Recommandations automatiques ---
  const recommendations: string[] = [];
  if (suitability === 'Suitable') {
      if (anomaly) {
          recommendations.push("Urgent irrigation required due to anomaly.");
      } else if (droughtLevel === 2) {
          recommendations.push("High drought level detected. Irrigation is necessary.");
      } else if (droughtLevel === 1) {
          recommendations.push("Medium drought detected. Monitor soil and consider irrigation.");
      }
      
      if (vegHealth === 0) {
          recommendations.push("Vegetation health is poor. Fertilization is recommended.");
      }
      
      if (recommendations.length === 0) {
           recommendations.push("Conditions are optimal. Proceed with standard procedures.");
      }

  } else {
      recommendations.push("Corrective actions are required before proceeding.");
  }

  // --- Final Outputs ---
  let yieldCategory: string;
  if (yieldValue > 400) yieldCategory = "High";
  else if (yieldValue > 200) yieldCategory = "Medium";
  else yieldCategory = "Low";

  let waterStress: 'High' | 'Medium' | 'Low' = 'Low';
  if(droughtLevel === 2) waterStress = 'High';
  if(droughtLevel === 1) waterStress = 'Medium';


  const weatherRisks: string[] = [];
  if (temperature > 35) weatherRisks.push("High temperature stress.");
  if (rainfall < 5 && !data.irrigationAvailable) weatherRisks.push("Risk of drought conditions.");
  if (data.windSpeed > 30) weatherRisks.push("Strong winds may damage crops.");

  return {
    suitability,
    recommendations,
    yieldCategory,
    weatherRisks,
    correctiveActions,
    waterStress: waterStress,
    expectedYield: yieldValue,
    raw: {
      isAgricultural,
      yieldValue,
      droughtLevel,
      vegHealth,
      anomaly
    }
  };
}
