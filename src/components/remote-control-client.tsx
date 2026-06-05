"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Fan, Power, Droplets, Bot, Loader } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDrone } from "@/hooks/use-drone";
import { useRouter } from "next/navigation";
import { usePageTitle } from "@/hooks/use-page-title";

export function RemoteControlClient() {
  const { toast } = useToast();
  const [irrigation, setIrrigation] = useState(false);
  const [ventilation, setVentilation] = useState(true);
  const [valvePressure, setValvePressure] = useState([50]);
  const { droneStatus, deployDrone } = useDrone();
  const router = useRouter();
  const { setPageTitle } = usePageTitle();

  useEffect(() => {
    setPageTitle("Remote Control");
  }, [setPageTitle]);


  const handleAction = (action: string) => {
    toast({
      title: "Action Sent",
      description: `The command "${action}" has been sent to the network.`,
    });
  };

  const handleDeploy = () => {
    handleAction("Deploy Drone");
    deployDrone();
    toast({
      title: "Drone Deploying",
      description: "Navigating to analysis page...",
    });
    router.push("/dashboard/drone-imagery");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Remote Monitoring & Control</CardTitle>
        <CardDescription>
          Manage your farm equipment and systems from anywhere.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Irrigation System</CardTitle>
            <CardDescription>Control the main water valve.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center space-x-2">
                <Switch
                    id="irrigation-switch"
                    checked={irrigation}
                    onCheckedChange={(checked) => {
                        setIrrigation(checked);
                        handleAction(`Turn Irrigation ${checked ? 'On' : 'Off'}`);
                    }}
                />
                <Label htmlFor="irrigation-switch" className="flex items-center gap-2">
                    <Power /> Main Valve ({irrigation ? 'Open' : 'Closed'})
                </Label>
            </div>
            <div>
                <Label htmlFor="valve-pressure" className="flex items-center gap-2 mb-2"><Droplets/>Valve Pressure: {valvePressure[0]}%</Label>
                <Slider
                    id="valve-pressure"
                    max={100}
                    step={10}
                    value={valvePressure}
                    onValueChange={setValvePressure}
                    onValueCommit={() => handleAction(`Set Valve Pressure to ${valvePressure[0]}%`)}
                    disabled={!irrigation}
                />
            </div>
          </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Ventilation System</CardTitle>
                <CardDescription>Manage greenhouse air circulation.</CardDescription>
            </CardHeader>
             <CardContent className="space-y-4">
                 <div className="flex items-center space-x-2">
                    <Switch
                        id="ventilation-switch"
                        checked={ventilation}
                        onCheckedChange={(checked) => {
                            setVentilation(checked);
                            handleAction(`Turn Ventilation ${checked ? 'On' : 'Off'}`);
                        }}
                    />
                    <Label htmlFor="ventilation-switch" className="flex items-center gap-2">
                        <Fan className={cn(ventilation && "animate-spin")} /> Fans ({ventilation ? 'Active' : 'Inactive'})
                    </Label>
                </div>
            </CardContent>
        </Card>
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Autonomous Drone</CardTitle>
                <CardDescription>Deploy the drone for automated field scouting.</CardDescription>
            </CardHeader>
             <CardContent className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Status: <span className="text-primary capitalize">{droneStatus}</span></p>
                   <p className="text-xs text-muted-foreground">
                    {droneStatus === 'scouting' ? 'Flight in progress...' : 'Ready for deployment.'}
                  </p>
                </div>
                <Button 
                  onClick={handleDeploy} 
                  disabled={droneStatus !== 'idle'}
                >
                  {droneStatus === 'scouting' ? <Loader className="mr-2 animate-spin"/> : <Bot className="mr-2"/>}
                  {droneStatus === 'scouting' ? 'Scouting...' : 'Deploy Scout'}
                </Button>
            </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
