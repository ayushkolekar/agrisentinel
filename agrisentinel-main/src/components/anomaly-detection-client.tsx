"use client";

import { useState, useTransition, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader, ShieldCheck, AlertTriangle, AlertCircle, Info, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { handleDetectAnomalies } from "@/lib/actions";
import type { DetectAnomaliesOutput } from "@/ai/flows/detect-anomalies";
import { useAlerts } from "@/hooks/use-alerts";
import { usePageTitle } from "@/hooks/use-page-title";
import { cropYieldData } from "@/data/crop-yield-data";

/**
 * Converts the crop yield JSON data to proper CSV/TSV format string
 * Updated to handle tab-separated values correctly
 */
function formatCropDataAsCSV(): string {
  const data = cropYieldData;
  
  if (!data || data.length === 0) {
    return "";
  }

  // Get headers from first row
  const headers = Object.keys(data[0]);
  const csvHeaders = headers.join('\t'); // Use tabs to match your data format
  
  // Convert each row to TSV format
  const csvRows = data.map(row => {
    return headers.map(header => {
      const value = (row as any)[header];
      // Handle null/undefined values
      if (value === null || value === undefined) {
        return '';
      }
      // Convert to string, no quotes needed for TSV
      return String(value);
    }).join('\t');
  });

  return [csvHeaders, ...csvRows].join('\n');
}

/**
 * Gets the appropriate icon for alert severity
 */
function getSeverityIcon(severity: string) {
  switch (severity) {
    case 'Critical':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'High':
      return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    case 'Medium':
      return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    case 'Low':
      return <Info className="h-4 w-4 text-blue-500" />;
    default:
      return <AlertTriangle className="h-4 w-4" />;
  }
}

/**
 * Gets the appropriate variant for alert based on severity
 */
function getAlertVariant(severity: string) {
  return severity === 'Critical' ? 'destructive' : 'default';
}

/**
 * Gets the appropriate color class for anomaly type badges - updated for exact 4 types
 */
function getAnomalyTypeColor(type: string): string {
  switch (type) {
    case 'Extreme Numerical Anomalies':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Missing Values':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Swapped Categories':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'Logical Anomalies':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function AnomalyDetectionClient() {
  const [isDetecting, startDetectingTransition] = useTransition();
  const { toast } = useToast();
  const [analysisResult, setAnalysisResult] = useState<DetectAnomaliesOutput | null>(null);
  const { setAlertCount } = useAlerts();
  const { setPageTitle } = usePageTitle();

  useEffect(() => {
    setPageTitle("Anomaly Detection");
  }, [setPageTitle]);

  useEffect(() => {
    const csvData = formatCropDataAsCSV();

    if (!csvData) {
      toast({
        title: "No Data Available",
        description: "No crop yield data found to analyze.",
        variant: "destructive",
      });
      return;
    }

    console.log("Formatted data sample:", csvData.split('\n').slice(0, 3).join('\n')); // Debug log

    startDetectingTransition(async () => {
      try {
        const result = await handleDetectAnomalies({ sensorData: csvData });
        
        if (result.error) {
          console.error("Analysis error:", result.error);
          toast({
            title: "Analysis Failed", 
            description: result.error,
            variant: "destructive",
          });
          setAnalysisResult(null);
        } else {
          console.log("Analysis result:", result.data); // Debug log
          setAnalysisResult(result.data);
          
          // Show success toast if anomalies were found
          if (result.data && result.data.alerts.length > 0) {
            const totalAnomalies = result.data.alerts.reduce((sum, alert) => 
              sum + alert.anomalies.reduce((innerSum, anomaly) => innerSum + anomaly.occurrences.length, 0), 0
            );
            toast({
              title: "Analysis Complete",
              description: `Found ${totalAnomalies} anomalies across ${result.data.alerts.length} column(s)`,
              variant: "default",
            });
          } else {
            toast({
              title: "Analysis Complete",
              description: "No anomalies detected in the data",
              variant: "default",
            });
          }
        }
      } catch (error) {
        console.error('Detection error:', error);
        toast({
          title: "Analysis Error",
          description: "An unexpected error occurred during anomaly detection.",
          variant: "destructive",
        });
        setAnalysisResult(null);
      }
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toast]);

  useEffect(() => {
    if (analysisResult) {
      setAlertCount(analysisResult.alerts.length);
    } else {
      setAlertCount(0);
    }
  }, [analysisResult, setAlertCount]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Agricultural Data Anomaly Detection</CardTitle>
        <CardDescription>
          AI-powered analysis of crop yield data to detect the 4 injected anomaly types: 
          <strong>Extreme Numerical Anomalies</strong>, <strong>Missing Values</strong>, 
          <strong>Swapped Categories</strong>, and <strong>Logical Anomalies</strong>. 
          The system analyzes {cropYieldData?.length || 0} records automatically.
        </CardDescription>
      </CardHeader>
      <CardContent className="min-h-[25rem]">
        {isDetecting ? (
          <div className="flex items-center justify-center rounded-md border border-dashed p-8 h-full">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Loader className="h-8 w-8 animate-spin text-primary" />
              <p className="font-medium">Analyzing crop data...</p>
              <p className="text-sm">Detecting the 4 injected anomaly types: Extreme Numerical, Missing Values, Swapped Categories, and Logical Anomalies</p>
            </div>
          </div>
        ) : analysisResult ? (
          <div className="space-y-4 h-96 overflow-auto p-1">
            {analysisResult.alerts.length > 0 ? (
              <>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>{analysisResult.alerts.length}</strong> column(s) contain anomalies from the 4 injected types: 
                    <span className="font-medium"> Extreme Numerical Anomalies, Missing Values, Swapped Categories, and Logical Anomalies</span>.
                    Each alert below shows the specific anomaly types detected in that column.
                  </p>
                </div>
                
                {analysisResult.alerts.map((alert, index) => (
                  <Alert key={index} variant={getAlertVariant(alert.severity)} className="relative">
                    {getSeverityIcon(alert.severity)}
                    <AlertTitle className="flex items-center gap-2">
                      <span>Alert for {alert.column}</span>
                      <span className="text-xs text-muted-foreground">
                        ({alert.anomalies.map(a => a.type).join(', ')})
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-md ${
                        alert.severity === 'Critical' ? 'bg-red-100 text-red-800' :
                        alert.severity === 'High' ? 'bg-orange-100 text-orange-800' :
                        alert.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {alert.severity}
                      </span>
                    </AlertTitle>
                    
                    <AlertDescription>
                      <div className="mt-2 space-y-3">
                        <p className="text-sm leading-relaxed">{alert.description}</p>
                        
                        <div className="space-y-3">
                          {alert.anomalies.map((anomaly, idx) => (
                            <div key={idx} className="border-l-2 border-muted pl-3">
                              <div className="flex items-center gap-2 mb-2">
                                <span className={`px-2 py-1 text-xs font-medium rounded-md border ${getAnomalyTypeColor(anomaly.type)}`}>
                                  {anomaly.type}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  ({anomaly.occurrences.length} occurrence{anomaly.occurrences.length !== 1 ? 's' : ''})
                                </span>
                              </div>
                              
                              <ul className="list-disc pl-4 text-xs space-y-0.5 text-muted-foreground">
                                {anomaly.occurrences.slice(0, 8).map((occurrence, occIdx) => (
                                  <li key={occIdx}>{occurrence}</li>
                                ))}
                                {anomaly.occurrences.length > 8 && (
                                  <li className="text-xs italic text-muted-foreground/80">
                                    ... and {anomaly.occurrences.length - 8} more occurrences
                                  </li>
                                )}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </AlertDescription>
                  </Alert>
                ))}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full rounded-md border border-dashed">
                <ShieldCheck className="w-12 h-12 mb-4 text-green-500"/>
                <h3 className="text-lg font-semibold mb-2">No Anomalies Detected</h3>
                <p className="text-sm max-w-md">
                  All crop yield data appears to be within expected ranges. 
                  None of the 4 injected anomaly types were detected: no extreme numerical anomalies, 
                  missing values, swapped categories, or logical anomalies found.
                </p>
                <div className="mt-4 text-xs text-muted-foreground">
                  Analyzed {cropYieldData?.length || 0} records across all data columns
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full rounded-md border border-dashed">
            <AlertTriangle className="w-12 h-12 mb-4 text-orange-500"/>
            <h3 className="text-lg font-semibold mb-2">Analysis Failed</h3>
            <p className="text-sm max-w-md">
              An error occurred while analyzing the crop data. 
              Please check the console logs and try refreshing the page.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}