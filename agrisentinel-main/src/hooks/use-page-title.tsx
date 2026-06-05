"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo, useCallback } from "react";
import { usePathname } from "next/navigation";

type Breadcrumb = {
  href: string;
  label: string;
};

type PageTitleContextType = {
  pageTitle: string;
  setPageTitle: (title: string) => void;
  breadcrumbs: Breadcrumb[];
};

const PageTitleContext = createContext<PageTitleContextType | undefined>(undefined);

const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/drone-imagery", label: "Drone Imagery" },
    { href: "/dashboard/field-observation", label: "Field Observation" },
    { href: "/dashboard/anomaly-detection", label: "Alerts" },
    { href: "/dashboard/historical-data", label: "Historical Data" },
    { href: "/dashboard/remote-control", label: "Remote Control" },
];

export function PageTitleProvider({ children }: { children: ReactNode }) {
  const [pageTitle, setPageTitle] = useState("Dashboard");
  const pathname = usePathname();

  const breadcrumbs = useMemo(() => {
    const pathParts = pathname.split('/').filter(part => part);
    if (pathParts.length <= 1) return [];

    const crumbs: Breadcrumb[] = pathParts.slice(1).map((part, index) => {
      const href = `/${pathParts.slice(0, index + 2).join('/')}`;
      const navLink = navLinks.find(link => link.href === href);
      return {
        href,
        label: navLink ? navLink.label : part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' '),
      };
    });
    return crumbs;
  }, [pathname]);

  const handleSetPageTitle = useCallback((title: string) => {
    setPageTitle(title);
  }, []);

  return (
    <PageTitleContext.Provider value={{ pageTitle, setPageTitle: handleSetPageTitle, breadcrumbs }}>
      {children}
    </PageTitleContext.Provider>
  );
}

export function usePageTitle() {
  const context = useContext(PageTitleContext);
  if (context === undefined) {
    throw new Error("usePageTitle must be used within a PageTitleProvider");
  }
  return context;
}
