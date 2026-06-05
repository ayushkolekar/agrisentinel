"use client";

import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AgriSentinelLogo } from "@/components/icons";
import {
  ArrowRight,
  ChevronDown,
  Camera,
  Microscope,
  Shield,
  LineChart,
  RadioTower,
} from "lucide-react";

export function LandingPage() {
  const featuresRef = useRef<HTMLElement>(null);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const features = [
    {
      icon: <Camera className="size-8 text-primary" />,
      title: "Drone Imagery",
      description: "AI-powered insights from drone photos on crop health.",
      href: "/dashboard/drone-imagery",
    },
    {
      icon: <Microscope className="size-8 text-primary" />,
      title: "Field Observations",
      description: "Log observations and get AI analysis for causes and actions.",
      href: "/dashboard/field-observation",
    },
    {
      icon: <Shield className="size-8 text-primary" />,
      title: "Anomaly Detection",
      description: "Detect anomalies and potential threats like pest attacks.",
      href: "/dashboard/anomaly-detection",
    },
    {
      icon: <LineChart className="size-8 text-primary" />,
      title: "Historical Data",
      description: "Analyze past yields and weather patterns.",
      href: "/dashboard/historical-data",
    },
     {
      icon: <RadioTower className="size-8 text-primary" />,
      title: "Remote Control",
      description: "Manage farm equipment and systems from anywhere.",
      href: "/dashboard/remote-control",
    },
  ];

  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <AgriSentinelLogo className="size-10 text-primary" />
            <span className="text-2xl font-bold font-headline">AgriSentinel</span>
          </Link>
          <Button asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] py-16 md:py-24 overflow-hidden">
            <div className="absolute inset-x-0 m-auto h-48 w-full bg-accent opacity-30 blur-3xl"></div>
             <div className="relative z-10 text-center max-w-3xl mx-auto mb-12">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
                  Your Farm Command Center
                </h1>
                <p className="text-muted-foreground text-lg mb-8">
                  The future of agriculture is intelligent, automated, and right at your fingertips.
                </p>
                <Button size="lg" onClick={scrollToFeatures}>
                    Explore Core Features
                    <ChevronDown className="ml-2 size-5 animate-bounce" />
                </Button>
          </div>
        </section>
        
        <section id="features" ref={featuresRef} className="container mx-auto px-4 md:px-6 py-16 md:py-24">
           <h2 className="text-3xl font-bold text-center mb-12">All-In-One Platform</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {features.map((feature, i) => (
              <Link href={feature.href} key={feature.title} passHref>
                <Card
                  className="group transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl bg-card/50 hover:bg-card border-border/50 hover:border-primary/20 overflow-hidden"
                >
                  <CardHeader>
                    <div
                      className={`p-3 rounded-lg mb-4 bg-primary/10`}
                    >
                      {feature.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-6 h-12">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-primary font-medium text-sm">
                      <span>Go to module</span>
                      <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t bg-secondary/50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-6 text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} AgriSentinel. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
      <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
}
