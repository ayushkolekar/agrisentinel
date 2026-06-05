import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-field-observations.ts';
import '@/ai/flows/analyze-drone-imagery.ts';
import '@/ai/flows/detect-anomalies.ts';
import '@/ai/tools/anomaly-detection-tool.ts';
