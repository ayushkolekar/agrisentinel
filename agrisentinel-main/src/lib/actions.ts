"use server";

import {
  analyzeFieldObservation,
  type AnalyzeFieldObservationInput,
} from "@/ai/flows/analyze-field-observations";

import {
  analyzeDroneImagery,
  type AnalyzeDroneImageryInput,
} from "@/ai/flows/analyze-drone-imagery";

import {
  detectAnomalies,
  type DetectAnomaliesInput,
  type DetectAnomaliesOutput,
} from "@/ai/flows/detect-anomalies";

export async function handleAnalyzeObservation(observationText: string) {
  try {
    const input: AnalyzeFieldObservationInput = { observationText };
    const result = await analyzeFieldObservation(input);
    return { data: result };
  } catch (error: any) {
    console.error("Error analyzing observation:", error);
    return { error: error.message || "An unexpected error occurred. Please try again." };
  }
}

export async function handleAnalyzeDroneImagery(photoDataUri: string) {
  try {
    const input: AnalyzeDroneImageryInput = { photoDataUri };
    const result = await analyzeDroneImagery(input);
    return { data: result };
  } catch (error: any) {
    console.error("Error analyzing drone imagery:", error);
    return { error: error.message || "An unexpected error occurred. Please try again." };
  }
}

export async function handleDetectAnomalies(input: DetectAnomaliesInput): Promise<{
  data?: DetectAnomaliesOutput;
  error?: string;
}> {
  try {
    const result = await detectAnomalies(input);
    return { data: result };
  } catch (error: any) {
    console.error("Error detecting anomalies:", error);
    return { error: error.message || "An unexpected error occurred. Please try again." };
  }
}
