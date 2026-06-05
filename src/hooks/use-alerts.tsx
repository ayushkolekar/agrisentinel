"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type AlertsContextType = {
  alertCount: number;
  setAlertCount: (count: number) => void;
};

const AlertsContext = createContext<AlertsContextType | undefined>(undefined);

export function AlertsProvider({ children }: { children: ReactNode }) {
  const [alertCount, setAlertCount] = useState(0);

  return (
    <AlertsContext.Provider value={{ alertCount, setAlertCount }}>
      {children}
    </AlertsContext.Provider>
  );
}

export function useAlerts() {
  const context = useContext(AlertsContext);
  if (context === undefined) {
    throw new Error("useAlerts must be used within an AlertsProvider");
  }
  return context;
}
