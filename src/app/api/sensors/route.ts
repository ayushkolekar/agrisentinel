
import { NextResponse } from 'next/server';

export async function GET() {
  // In a real application, you would fetch this data from your IoT backend
  // or sensor gateway. For this example, we're simulating live data.
  const simulatedData = {
    temperature: 28 + Math.random() * 4,     // e.g., 28-32 °C
    soilMoisture: 45 + Math.random() * 10,  // e.g., 45-55 %
    lightLevel: 50000 + Math.random() * 10000, // e.g., 50,000-60,000 lx
    humidity: 60 + Math.random() * 10, // e.g., 60-70%
    wind: 12 + Math.random() * 6, // e.g., 12-18 km/h
  };

  return NextResponse.json(simulatedData);
}
