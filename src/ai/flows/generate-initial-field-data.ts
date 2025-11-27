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
  fieldDescription: z
    .string()
    .describe(
      'A description of the field, including location, crop type, and size.'
    ),
});
export type GenerateInitialFieldDataInput = z.infer<
  typeof GenerateInitialFieldDataInputSchema
>;

const GenerateInitialFieldDataOutputSchema = z.object({
  temperature: z.number().describe('The average temperature in Celsius.'),
  humidity: z.number().describe('The average humidity as a percentage.'),
  windSpeed: z.number().describe('The average wind speed in km/h.'),
  rainfall: z.number().describe('The average rainfall in mm.'),
  ndvi: z.number().describe('The NDVI (Normalized Difference Vegetation Index).'),
  soilQuality: z.number().describe('The soil quality on a scale of 1 to 10.'),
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
  prompt: `You are an agricultural expert. Based on the following description of a field, generate realistic sample data for the following metrics:

- Temperature (Celsius)
- Humidity (%)
- Wind Speed (km/h)
- Rainfall (mm)
- NDVI
- Soil Quality (1-10)

Field Description: {{{fieldDescription}}}

Provide the data in JSON format. Do not add extra explanation.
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
    return output!;
  }
);
