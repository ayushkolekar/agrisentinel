'use server';

/**
 * @fileOverview A flow for analyzing drone imagery of fields using Groq Vision.
 */

import { ai, groq } from '@/ai/genkit';
import { z } from 'genkit';

const AnalyzeDroneImageryInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A drone photo of a field, as a data URI that must include a MIME type and use Base64 encoding."
    ),
});
export type AnalyzeDroneImageryInput = z.infer<typeof AnalyzeDroneImageryInputSchema>;

const AnalyzeDroneImageryOutputSchema = z.object({
  analysis: z.string().describe('A detailed analysis of the drone imagery.'),
});
export type AnalyzeDroneImageryOutput = z.infer<typeof AnalyzeDroneImageryOutputSchema>;

export async function analyzeDroneImagery(
  input: AnalyzeDroneImageryInput
): Promise<AnalyzeDroneImageryOutput> {
  return analyzeDroneImageryFlow(input);
}

const analyzeDroneImageryFlow = ai.defineFlow(
  {
    name: 'analyzeDroneImageryFlow',
    inputSchema: AnalyzeDroneImageryInputSchema,
    outputSchema: AnalyzeDroneImageryOutputSchema,
  },
  async input => {
    try {
      const completion = await groq.chat.completions.create({
        model: "llama-3.2-11b-vision-preview",
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "You are an expert in agricultural remote sensing. Analyze this drone image of a farmer's field. Identify areas of concern like nutrient deficiencies, pests, water stress, or anomalies. Provide a concise, professional analysis." },
              {
                type: "image_url",
                image_url: {
                  url: input.photoDataUri,
                },
              },
            ],
          },
        ],
        temperature: 0.2,
        max_tokens: 1024,
      });

      return {
        analysis: completion.choices[0]?.message?.content || "Could not generate analysis."
      };
    } catch (error: any) {
      console.error("Groq Vision Error:", error);
      throw new Error(`Vision Analysis failed: ${error.message}. Please ensure GROQ_API_KEY is set.`);
    }
  }
);
