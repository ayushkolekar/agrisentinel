import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';
import Groq from 'groq-sdk';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-1.5-flash',
});

// Initialize Groq client for high-performance, high-quota AI tasks
export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || process.env.NEXT_PUBLIC_GROQ_API_KEY || '',
});
