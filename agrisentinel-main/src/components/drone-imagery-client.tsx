"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Camera, Loader, Sparkles, Upload } from "lucide-react";
import { handleAnalyzeDroneImagery } from "@/lib/actions";
import type { AnalyzeDroneImageryOutput } from "@/ai/flows/analyze-drone-imagery";
import { useDrone } from "@/hooks/use-drone";
import { usePageTitle } from "@/hooks/use-page-title";

export function DroneImageryClient() {
  const [isAnalyzing, startAnalyzingTransition] = useTransition();
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUri, setImageDataUri] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeDroneImageryOutput | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { droneStatus, droneImageUri, setDroneStatus } = useDrone();
  const { setPageTitle } = usePageTitle();

  useEffect(() => {
    setPageTitle("Drone Imagery Analysis");
  }, [setPageTitle]);


  useEffect(() => {
    if (droneStatus === 'analyzing' && droneImageUri) {
      setImagePreview(droneImageUri); // Note: this is a data URI, not a blob URL
      setImageDataUri(droneImageUri);
      onAnalyze(droneImageUri);
      setDroneStatus('idle'); // Reset status
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [droneStatus, droneImageUri]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          title: "Image too large",
          description: "Please upload an image smaller than 4MB.",
          variant: "destructive",
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUri = e.target?.result as string;
        setImagePreview(URL.createObjectURL(file));
        setImageDataUri(dataUri);
        setAnalysisResult(null); // Clear previous results
      };
      reader.readAsDataURL(file);
    }
  };

  const onAnalyze = (dataUri?: string) => {
    const finalDataUri = dataUri || imageDataUri;
    if (!finalDataUri) {
      toast({
        title: "No Image Selected",
        description: "Please upload a drone image to analyze.",
        variant: "destructive",
      });
      return;
    }
    startAnalyzingTransition(async () => {
      const result = await handleAnalyzeDroneImagery(finalDataUri);
      if (result.error) {
        toast({
          title: "Analysis Failed",
          description: result.error,
          variant: "destructive",
        });
        setAnalysisResult(null);
      } else {
        setAnalysisResult(result.data);
      }
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Upload Drone Photo</CardTitle>
          <CardDescription>Select a drone image of your field for AI analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="flex items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50"
            onClick={() => fileInputRef.current?.click()}
          >
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Drone image preview"
                width={500}
                height={256}
                className="object-contain w-full h-full rounded-lg"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-muted-foreground">
                <Upload className="w-10 h-10 mb-2" />
                <p>Click to upload an image</p>
                <p className="text-xs">(Max 4MB)</p>
              </div>
            )}
            <Input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={() => onAnalyze()} disabled={isAnalyzing || !imageDataUri} className="w-full">
            {isAnalyzing ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2 h-4 w-4" />}
            Analyze Image
          </Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>AI Analysis Results</CardTitle>
          <CardDescription>Review the AI-generated assessment of your field.</CardDescription>
        </CardHeader>
        <CardContent>
          {isAnalyzing ? (
            <div className="flex items-center justify-center h-64 rounded-md border border-dashed">
              <Loader className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : analysisResult ? (
            <div className="text-sm space-y-4 p-4 bg-muted/50 rounded-md h-64 overflow-auto">
              <p className="font-semibold text-primary-foreground bg-primary -m-4 mb-4 p-4 rounded-t-md flex items-center gap-2">
                <Sparkles className="h-4 w-4" /> AI Analysis
              </p>
              <p className="whitespace-pre-wrap">{analysisResult.analysis}</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64 rounded-md border border-dashed">
              <p>Your analysis results will appear here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
