'use server';

import { ai, groq } from '@/ai/genkit';
import { z } from 'genkit';
import { detectAnomaliesInTimeSeries } from '@/services/anomaly-detection-service';

const DetectAnomaliesInputSchema = z.object({
  sensorData: z.string().describe('CSV/TSV data representing agricultural sensor and crop yield information.'),
});

const AnomalyInstanceSchema = z.object({
  type: z.enum(["Extreme Numerical Anomalies", "Missing Values", "Swapped Categories", "Logical Anomalies"]),
  occurrences: z.array(z.string())
});

const ColumnAlertSchema = z.object({
  column: z.string(),
  severity: z.enum(['Low', 'Medium', 'High', 'Critical']),
  description: z.string(),
  anomalies: z.array(AnomalyInstanceSchema)
});

const DetectAnomaliesOutputSchema = z.object({
  alerts: z.array(ColumnAlertSchema),
});

export type DetectAnomaliesInput = z.infer<typeof DetectAnomaliesInputSchema>;
export type DetectAnomaliesOutput = z.infer<typeof DetectAnomaliesOutputSchema>;

export async function detectAnomalies(input: { sensorData: string }): Promise<DetectAnomaliesOutput> {
  return detectAnomaliesFlow(input);
}

const detectAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectAnomaliesFlow',
    inputSchema: DetectAnomaliesInputSchema,
    outputSchema: DetectAnomaliesOutputSchema,
  },
  async (input) => {
    // 1. Run local deterministic analysis first via our tool logic
    const toolFindings = await detectAnomaliesInTimeSeries(input.sensorData);
    
    if (!toolFindings || toolFindings.length === 0) {
      return { alerts: [] };
    }

    // 2. Use Groq to summarize findings into the required schema
    // Llama 3 on Groq is excellent at following JSON schemas
    const systemPrompt = `You are an expert agricultural data analyst. 
    You will be provided with raw anomaly data detected by a processing tool.
    Your task is to summarize these findings into a structured JSON report.
    
    RULES:
    1. Report ALL anomalies provided.
    2. Group by column name.
    3. Severity should be 'Critical' for logical anomalies, 'High' for outliers, 'Medium' for missing/swapped.
    4. Mapping types:
       - 'outlier' -> "Extreme Numerical Anomalies"
       - 'missing' -> "Missing Values"
       - 'swapped' -> "Swapped Categories"
       - 'logical' -> "Logical Anomalies"
       
    Output MUST be valid JSON matching this schema:
    { "alerts": [ { "column": string, "severity": "Low"|"Medium"|"High"|"Critical", "description": string, "anomalies": [ { "type": string, "occurrences": string[] } ] } ] }`;

    const userPrompt = `Here are the tool findings: ${JSON.stringify(toolFindings)}`;

    try {
      const completion = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.1,
      });

      const content = completion.choices[0]?.message?.content;
      if (!content) throw new Error("No response from Groq");
      
      return JSON.parse(content) as DetectAnomaliesOutput;
    } catch (error: any) {
      console.error("Groq Analysis Error:", error);
      throw new Error(`AI Analysis failed: ${error.message}. Please ensure GROQ_API_KEY is set.`);
    }
  }
);
