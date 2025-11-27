// src/ai/flows/generate-initial-field-data.ts
'use server';
/**
 * @fileOverview Generates initial sample field data based on a user-provided description.
 *
 * - generateInitialFieldData - A function that takes a field description and returns sample data.
 * - GenerateInitialFieldDataInput - The input type for the generateInitialFieldData function.
 * - GenerateInitialFieldDataOutput - The return type for the generateInitialFieldData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialFieldDataInputSchema = z.object({
  surface: z.number().describe('The surface area of the field in hectares.'),
  cropType: z.string().describe('The type of crop being grown (e.g., maïs, blé, tomate, pomme de terre).'),
  sowingDate: z.string().describe('The sowing date (YYYY-MM-DD).'),
  soilType: z.string().describe('The type of soil (e.g., limoneux, sableux, argileux).'),
  irrigationAvailable: z.boolean().describe('Is irrigation available?'),
  recentFertilization: z.boolean().describe('Has there been recent fertilization?'),
  visualState: z.string().describe('The visual state of the plants (e.g., Bon, Moyen, Mauvais).'),
  location: z.string().describe('The location of the plot (city and placement).'),
});
export type GenerateInitialFieldDataInput = z.infer<
  typeof GenerateInitialFieldDataInputSchema
>;

const GenerateInitialFieldDataOutputSchema = z.object({
  temperature: z.number().describe('The average temperature in Celsius.'),
  humidity: z.number().describe('The average humidity as a percentage.'),
  windSpeed: z.number().describe('The average wind speed in km/h.'),
  rainfall: z.number().describe('The average rainfall in mm.'),
  ndvi: z.number().describe('The NDVI (Normalized Difference Vegetation Index) between 0 and 1.'),
  soilQuality: z.number().describe('The soil quality on a scale of 1 to 10.'),
  soil_moisture: z.number().describe('The soil moisture percentage (e.g., 10-60%).'),
  solar_radiation: z.number().describe('The solar radiation in W/m² (e.g., 150-300).'),
});
export type GenerateInitialFieldDataOutput = z.infer<
  typeof GenerateInitialFieldDataOutputSchema
>;

export async function generateInitialFieldData(
  input: GenerateInitialFieldDataInput
): Promise<GenerateInitialFieldDataOutput> {
  return generateInitialFieldDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialFieldDataPrompt',
  input: {schema: GenerateInitialFieldDataInputSchema},
  output: {schema: GenerateInitialFieldDataOutputSchema},
  prompt: `You are an agricultural expert. Based on the following information about a field, generate realistic sample data for the metrics below.

- Temperature (Celsius)
- Humidity (%)
- Wind Speed (km/h)
- Rainfall (mm)
- NDVI (0 to 1)
- Soil Quality (1-10)
- Soil Moisture (%)
- Solar Radiation (W/m²)

Field Information:
- Surface Area: {{{surface}}} hectares
- Crop Type: {{{cropType}}}
- Sowing Date: {{{sowingDate}}}
- Soil Type: {{{soilType}}}
- Irrigation Available: {{{irrigationAvailable}}}
- Recent Fertilization: {{{recentFertilization}}}
- Visual State of Plants: {{{visualState}}}
- Location: {{{location}}}

Provide the data in JSON format. Do not add any extra explanation.
`,
});

const generateInitialFieldDataFlow = ai.defineFlow(
  {
    name: 'generateInitialFieldDataFlow',
    inputSchema: GenerateInitialFieldDataInputSchema,
    outputSchema: GenerateInitialFieldDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    // Ensure NDVI is within a realistic range
    if(output?.ndvi) {
      output.ndvi = Math.max(0, Math.min(1, output.ndvi));
    }
    return output!;
  }
);
