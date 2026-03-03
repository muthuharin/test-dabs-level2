"use client";

import React from "react";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, Search, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarProvider, useSidebar } from "@/hooks/use-sidebar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Routes that should render full-screen without sidebar or top bar
const FULLSCREEN_ROUTES = ["/daily-briefing/editor"];

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isCollapsed, isMobileOpen, toggle, toggleMobile, closeMobile } = useSidebar();
  const pathname = usePathname();

  // Full-screen mode: no sidebar, no top bar
  if (FULLSCREEN_ROUTES.some((r) => pathname.startsWith(r))) {
    return (
      <div className="h-screen overflow-hidden bg-background">{children}</div>
    );
  }

  // Get breadcrumb from pathname
  const segments = pathname.split("/").filter(Boolean);
  const breadcrumbs = segments.length === 0
    ? ["Dashboard"]
    : segments.map((s) => {
        // Convert kebab-case to Title Case
        return s.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
      });

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <AppSidebar isCollapsed={isCollapsed} isMobileOpen={isMobileOpen} onCloseMobile={closeMobile} />

      <div className={cn(
        "flex flex-1 flex-col overflow-hidden transition-all duration-200",
        isCollapsed ? "lg:ml-[60px]" : "lg:ml-[256px]"
      )}>
        {/* Top bar */}
        <header className="flex h-10 items-center gap-3  bg-background pr-4 shrink-0">
          <Button variant="ghost" size="icon" className="lg:hidden h-8 w-8" onClick={toggleMobile}>
            <Menu className="h-5 w-5" />
          </Button>

          <Button variant="ghost" size="icon" className="hidden lg:flex h-8 w-8" onClick={toggle}>
            {isCollapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </Button>

          <nav className="flex items-center gap-1.5 text-sm">
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span className="text-muted-foreground">{">"}</span>}
                <span className={cn(
                  i === breadcrumbs.length - 1 ? "font-medium text-foreground" : "text-muted-foreground"
                )}>
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </nav>

          <div className="ml-auto relative w-64 hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search" className="pl-9 h-7 bg-muted/50 border-0 focus-visible:ring-1" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <TooltipProvider delayDuration={0}>
            <SidebarProvider>
              <DashboardLayout>{children}</DashboardLayout>
            </SidebarProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
