"use client";

import { AgriSentinelLogo } from "@/components/icons";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarMenuBadge,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  LayoutGrid,
  Camera,
  Microscope,
  Home,
  Shield,
  LineChart,
  RadioTower,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard-header";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertsProvider, useAlerts } from "@/hooks/use-alerts";
import { DroneProvider } from "@/hooks/use-drone";
import { PageTitleProvider } from "@/hooks/use-page-title";

function AlertsBadge() {
  const { alertCount } = useAlerts();
  if (alertCount === 0) return null;
  return <SidebarMenuBadge>{alertCount}</SidebarMenuBadge>;
}

function SidebarNav() {
  const pathname = usePathname();
  const navItems = [
    { href: "/", icon: <Home />, label: "Home" },
    { href: "/dashboard", icon: <LayoutGrid />, label: "Dashboard" },
    { href: "/dashboard/drone-imagery", icon: <Camera />, label: "Drone Imagery" },
    {
      href: "/dashboard/field-observation",
      icon: <Microscope />,
      label: "Field Observation",
    },
    { href: "/dashboard/anomaly-detection", icon: <Shield />, label: "Alerts", badge: <AlertsBadge /> },
    {
      href: "/dashboard/historical-data",
      icon: <LineChart />,
      label: "Historical Data",
    },
    {
      href: "/dashboard/remote-control",
      icon: <RadioTower />,
      label: "Remote Control",
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <AgriSentinelLogo className="size-8 text-primary" />
          <h1 className="text-xl font-bold font-headline">AgriSentinel</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                href={item.href}
                asChild={true}
                isActive={pathname === item.href}
              >
                <Link href={item.href}>
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AlertsProvider>
      <DroneProvider>
        <PageTitleProvider>
          <SidebarProvider>
            <SidebarNav />
            <SidebarInset>
              <header className="sticky top-0 z-30 flex h-auto flex-col gap-4 border-b bg-background/95 px-4 pt-4 backdrop-blur-sm sm:px-6 sm:pt-6">
                <div className="flex items-center justify-end">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="overflow-hidden rounded-full"
                      >
                        <Avatar>
                          <AvatarImage
                            src="https://placehold.co/32x32.png"
                            alt="@farmer"
                            data-ai-hint="farmer portrait"
                          />
                          <AvatarFallback>F</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Settings</DropdownMenuItem>
                      <DropdownMenuItem>Support</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <DashboardHeader />
              </header>
              <main className="flex-1 p-4 sm:p-6">{children}</main>
            </SidebarInset>
          </SidebarProvider>
        </PageTitleProvider>
      </DroneProvider>
    </AlertsProvider>
  );
}
