// src/ai/tools/anomaly-detection-tool.ts

import { ai } from "@/ai/genkit";
import { z } from "zod";
import { detectAnomaliesInTimeSeries } from "@/services/anomaly-detection-service";

const AnomalyDetectionToolInputSchema = z.object({
  csvData: z.string().describe("The CSV data to analyze for anomalies"),
});

const AnomalyDetectionToolOutputSchema = z.object({
  anomalies: z.array(z.object({
    series: z.string().describe("The column/series name where the anomaly was found"),
    value: z.union([z.number(), z.string(), z.null()]).describe("The anomalous value"),
    index: z.number().describe("The row index where the anomaly was found"),
    type: z.enum(["outlier", "missing", "swapped", "logical"]).describe("The type of anomaly detected"),
    description: z.string().describe("A detailed description of the anomaly")
  })).describe("List of detected anomalies")
});

/**
 * Tool to detect anomalies in agricultural time series data
 */
export const getAnomalyScore = ai.defineTool(
  {
    name: "getAnomalyScore",
    description: "Analyzes agricultural CSV data to detect four types of anomalies: extreme values (outliers), missing values, invalid categories (swapped), and logical contradictions.",
    inputSchema: AnomalyDetectionToolInputSchema,
    outputSchema: AnomalyDetectionToolOutputSchema,
  },
  async (input) => {
    const anomalies = await detectAnomaliesInTimeSeries(input.csvData);
    
    return {
      anomalies: anomalies.map(anomaly => ({
        series: anomaly.series,
        value: anomaly.value,
        index: anomaly.index,
        type: anomaly.type,
        description: anomaly.description
      }))
    };
  }
);