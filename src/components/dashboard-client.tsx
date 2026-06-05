
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Thermometer,
  Droplets,
  Sun,
  Wind,
} from "lucide-react";
import { MapPin, Rss, Square, Wheat, Calendar, Tractor } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from "react";
import { usePageTitle } from "@/hooks/use-page-title";


function SensorDataGrid() {
    const [sensorData, setSensorData] = useState({
    temperature: 29,
    soilMoisture: 48,
    lightLevel: 55000,
    humidity: 65,
    wind: 15,
  });
  
  const [weatherData] = useState({
    forecast: "Partly cloudy",
  });


  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/sensors');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setSensorData(data);
      } catch (error) {
        console.error("Failed to fetch sensor data:", error);
      }
    };

    fetchData(); // Fetch immediately on mount
    const interval = setInterval(fetchData, 5000); // Then fetch every 5 seconds

    return () => clearInterval(interval);
  }, []);
  
  return (
     <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 mb-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Temperature</CardTitle>
          <Thermometer className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {sensorData.temperature.toFixed(1)}°C
          </div>
          <p className="text-xs text-muted-foreground">Live sensor data</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Soil Moisture</CardTitle>
          <Droplets className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {sensorData.soilMoisture.toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground">Optimal: 40-60%</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Light Level</CardTitle>
          <Sun className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {Math.round(sensorData.lightLevel).toLocaleString()} lx
          </div>
          <p className="text-xs text-muted-foreground">Sunlight exposure</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Humidity</CardTitle>
          <Droplets className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{sensorData.humidity.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">Air humidity</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Wind</CardTitle>
          <Wind className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{sensorData.wind.toFixed(1)} km/h</div>
          <p className="text-xs text-muted-foreground">{weatherData.forecast}</p>
        </CardContent>
      </Card>
    </div>
  )
}


function FarmDetails() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Farm Overview</CardTitle>
          <CardDescription>High-level details about your farm.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-4">
            <MapPin className="size-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Location</p>
              <p className="text-sm text-muted-foreground">Green Valley, California</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Square className="size-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Total Area</p>
              <p className="text-sm text-muted-foreground">150 Acres</p>
            </div>
          </div>
           <div className="flex items-center gap-4">
            <Rss className="size-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Sensor Network</p>
              <p className="text-sm text-muted-foreground">Online | 48 Active Nodes</p>
            </div>
          </div>
           <div className="flex items-center gap-4">
            <Wheat className="size-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Primary Crop</p>
              <p className="text-sm text-muted-foreground">Corn</p>
            </div>
          </div>
           <div className="flex items-center gap-4">
            <Calendar className="size-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Planting Date</p>
              <p className="text-sm text-muted-foreground">April 15, 2024</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Tractor className="size-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Next Operation</p>
              <p className="text-sm text-muted-foreground">Scheduled Fertilizing</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="overflow-hidden">
        <Image 
          src="https://placehold.co/600x400.png" 
          alt="Map of the farm"
          data-ai-hint="farm aerial"
          width={600}
          height={400}
          className="h-full w-full object-cover"
        />
      </Card>
    </div>
  )
}

function Overview() {
    const { setPageTitle } = usePageTitle();

    useEffect(() => {
        setPageTitle('Dashboard');
    }, [setPageTitle]);

  return (
    <div className="space-y-6">
      <SensorDataGrid />
      <FarmDetails />
    </div>
  );
}

export function DashboardClient() {
  return <Overview />;
}
