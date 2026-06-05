'use server';

/**
 * @fileOverview A flow for analyzing manually entered field observations using Groq.
 */

import { ai, groq } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeFieldObservationInputSchema = z.object({
  observationText: z.string().describe('Textual observation of the field.'),
});
export type AnalyzeFieldObservationInput = z.infer<typeof AnalyzeFieldObservationInputSchema>;

const AnalyzeFieldObservationOutputSchema = z.object({
  potentialCauses: z.array(z.string()).describe('A list of potential causes.'),
  suggestedActions: z.array(z.string()).describe('A detailed list of suggested actions.'),
});
export type AnalyzeFieldObservationOutput = z.infer<typeof AnalyzeFieldObservationOutputSchema>;

export async function analyzeFieldObservation(
  input: AnalyzeFieldObservationInput
): Promise<AnalyzeFieldObservationOutput> {
  return analyzeFieldObservationFlow(input);
}

const analyzeFieldObservationFlow = ai.defineFlow(
  {
    name: 'analyzeFieldObservationFlow',
    inputSchema: AnalyzeFieldObservationInputSchema,
    outputSchema: AnalyzeFieldObservationOutputSchema,
  },
  async input => {
    const systemPrompt = `You are an AI agronomist. Analyze the provided field observation. 
    Provide potential causes and recommended actions in JSON format.
    
    Output Schema:
    { "potentialCauses": string[], "suggestedActions": string[] }`;

    try {
      const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: input.observationText }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) throw new Error("No response from Groq");

      return JSON.parse(content) as AnalyzeFieldObservationOutput;
    } catch (error: any) {
      console.error("Groq Observation Analysis Error:", error);
      throw new Error(`Analysis failed: ${error.message}. Please ensure GROQ_API_KEY is set.`);
    }
  }
);
