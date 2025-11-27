'use server';
/**
 * @fileOverview Summarizes historical field data using GenAI to identify trends, patterns, and anomalies.
 *
 * - summarizeHistoricalData - A function that handles the summarization process.
 * - SummarizeHistoricalDataInput - The input type for the summarizeHistoricalData function.
 * - SummarizeHistoricalDataOutput - The return type for the summarizeHistoricalData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeHistoricalDataInputSchema = z.object({
  fieldData: z.string().describe('Historical field data in JSON format.'),
});
export type SummarizeHistoricalDataInput = z.infer<typeof SummarizeHistoricalDataInputSchema>;

const SummarizeHistoricalDataOutputSchema = z.object({
  summary: z.string().describe('A summary of the historical field data, identifying trends, patterns, and anomalies.'),
});
export type SummarizeHistoricalDataOutput = z.infer<typeof SummarizeHistoricalDataOutputSchema>;

export async function summarizeHistoricalData(input: SummarizeHistoricalDataInput): Promise<SummarizeHistoricalDataOutput> {
  return summarizeHistoricalDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeHistoricalDataPrompt',
  input: {schema: SummarizeHistoricalDataInputSchema},
  output: {schema: SummarizeHistoricalDataOutputSchema},
  prompt: `You are an expert in agriculture data analysis.
  You will be provided with historical field data in JSON format. Your task is to analyze this data and provide a summary that identifies trends, patterns, and anomalies.

  Historical Field Data:
  {{fieldData}}
  `,
});

const summarizeHistoricalDataFlow = ai.defineFlow(
  {
    name: 'summarizeHistoricalDataFlow',
    inputSchema: SummarizeHistoricalDataInputSchema,
    outputSchema: SummarizeHistoricalDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
