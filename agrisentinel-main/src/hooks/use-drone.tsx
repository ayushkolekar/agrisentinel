"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { useToast } from "./use-toast";

// This is a mock image of a field with some visible issues.
// In a real application, this would be captured by a drone.
const MOCK_DRONE_IMAGE_URI = "https://storage.googleapis.com/static.aiforge.dev/agrisentinel/drone_image_with_issues.jpg";

type DroneStatus = 'idle' | 'scouting' | 'returning' | 'analyzing';

type DroneContextType = {
  droneStatus: DroneStatus;
  setDroneStatus: (status: DroneStatus) => void;
  droneImageUri: string | null;
  setDroneImageUri: (uri: string | null) => void;
  deployDrone: () => void;
};

const DroneContext = createContext<DroneContextType | undefined>(undefined);

async function fetchAndEncodeImage(url: string): Promise<string> {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
            resolve(reader.result as string);
        };
        reader.readAsDataURL(blob);
    });
}


export function DroneProvider({ children }: { children: ReactNode }) {
  const [droneStatus, setDroneStatus] = useState<DroneStatus>('idle');
  const [droneImageUri, setDroneImageUri] = useState<string | null>(null);
  const { toast } = useToast();

  const deployDrone = useCallback(() => {
    if (droneStatus !== 'idle') return;

    setDroneStatus('scouting');
    toast({ title: "Drone mission started", description: "Scouting field for anomalies." });

    // Simulate flight time
    setTimeout(() => {
      setDroneStatus('returning');
      toast({ title: "Drone returning", description: "Image captured, returning to base." });
      
      fetchAndEncodeImage(MOCK_DRONE_IMAGE_URI).then(dataUri => {
         // Simulate return and analysis handover
        setTimeout(() => {
          setDroneImageUri(dataUri);
          setDroneStatus('analyzing');
          toast({ title: "Image received", description: "Handing over to AI for analysis." });
        }, 2000);
      }).catch(err => {
        console.error("Failed to fetch drone image:", err);
        toast({ title: "Image Capture Failed", description: "Could not retrieve image from drone.", variant: "destructive" });
        setDroneStatus('idle');
      });
    }, 4000);

  }, [droneStatus, toast]);

  return (
    <DroneContext.Provider value={{ droneStatus, setDroneStatus, droneImageUri, setDroneImageUri, deployDrone }}>
      {children}
    </DroneContext.Provider>
  );
}

export function useDrone() {
  const context = useContext(DroneContext);
  if (context === undefined) {
    throw new Error("useDrone must be used within a DroneProvider");
  }
  return context;
}
