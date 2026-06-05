"use client";

import { useState, useTransition, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader, Leaf, Microscope, ChevronsRight } from "lucide-react";
import { handleAnalyzeObservation } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import type { AnalyzeFieldObservationOutput } from "@/ai/flows/analyze-field-observations";
import { usePageTitle } from "@/hooks/use-page-title";

export function FieldObservationClient() {
  const [isObserving, startObservingTransition] = useTransition();
  const { toast } = useToast();
  const [observation, setObservation] = useState("");
  const [analysisResult, setAnalysisResult] =
    useState<AnalyzeFieldObservationOutput | null>(null);
  const { setPageTitle } = usePageTitle();

  useEffect(() => {
    setPageTitle("Field Observation");
  }, [setPageTitle]);


  const onAnalyze = () => {
    if (!observation) {
      toast({
        title: "Observation is empty",
        description: "Please enter your field observations before analyzing.",
        variant: "destructive",
      });
      return;
    }
    startObservingTransition(async () => {
      const result = await handleAnalyzeObservation(observation);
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
    <Card>
      <CardHeader>
        <CardTitle>Manual Field Observation</CardTitle>
        <CardDescription>
          Spotted something? Get a quick analysis and suggestions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="e.g., 'Noticed yellow spots on leaves in the north-west corner of the field...'"
          value={observation}
          onChange={(e) => setObservation(e.target.value)}
          className="mb-4"
          rows={4}
        />
        {isObserving ? (
          <div className="flex items-center justify-center rounded-md border border-dashed p-8 h-64">
            <Loader className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : analysisResult ? (
          <div className="space-y-4 h-96 overflow-auto p-4 bg-muted/50 rounded-lg">
             <div>
              <h4 className="font-semibold mb-2 flex items-center"><Microscope className="mr-2 h-4 w-4 text-primary"/>Potential Causes</h4>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                {analysisResult.potentialCauses.map((cause, index) => (
                  <li key={index}>{cause}</li>
                ))}
              </ul>
            </div>
             <div>
              <h4 className="font-semibold mb-2 flex items-center"><ChevronsRight className="mr-2 h-4 w-4 text-primary"/>Suggested Actions</h4>
               <ul className="list-disc pl-5 space-y-1 text-sm">
                {analysisResult.suggestedActions.map((action, index) => (
                  <li key={index}>{action}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </CardContent>
      <CardFooter>
        <Button onClick={onAnalyze} disabled={isObserving} className="w-full">
          {isObserving ? (
            <Loader className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Leaf className="mr-2 h-4 w-4" />
          )}
          Analyze Observation
        </Button>
      </CardFooter>
    </Card>
  );
}
