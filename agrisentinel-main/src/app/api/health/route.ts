import { NextResponse } from 'next/server';

/**
 * Health check endpoint for cron jobs/heartbeats to prevent spin-down.
 */
export async function GET() {
  return NextResponse.json({ status: 'ok', timestamp: new Date().toISOString() });
}
