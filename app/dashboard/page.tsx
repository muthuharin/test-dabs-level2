"use client";

import React, { useState, useMemo } from "react";
import { Plus, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FilterPanel } from "@/components/dashboard/filter-panel";
import { ReportCard } from "@/components/dashboard/report-card";
import { ZoneFilter } from "@/components/dashboard/zone-filter";
import { RecentReports } from "@/components/dashboard/recent-reports";
import { MobileFilterDrawer } from "@/components/dashboard/mobile-filter-drawer";
import { reports } from "@/lib/constants";
import { formatDateHeading } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import type { StatusFilter } from "@/types";

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState(new Date(2026, 0, 4));
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("all");
  const [activeZone, setActiveZone] = useState("All Zones");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredReports = useMemo(() => {
    let result = [...reports];
    if (activeFilter === "published") result = result.filter((r) => r.status === "published");
    else if (activeFilter === "draft") result = result.filter((r) => r.status === "draft");
    else if (activeFilter === "shared_by_me") result = result.filter((r) => r.sharedBy);
    if (activeZone !== "All Zones") result = result.filter((r) => r.zone === activeZone);
    return result;
  }, [activeFilter, activeZone]);

  const groupedReports = useMemo(() => {
    const groups: Record<string, typeof reports> = {};
    filteredReports.forEach((report) => {
      if (!groups[report.date]) groups[report.date] = [];
      groups[report.date].push(report);
    });
    return groups;
  }, [filteredReports]);

  return (
    <div className="h-full pr-4 pb-4">
      {/* Mobile Filter Drawer */}
      <MobileFilterDrawer
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        activeZone={activeZone}
        onZoneChange={setActiveZone}
      />

       {/* Single large blue-bordered card wrapping ALL content */}
        {/* <div className="bg-background rounded border border-primary h-full overflow-hidden flex"> */}
          <div className="bg-background lg:rounded lg:border lg:border-primary h-full overflow-hidden flex">
        {/* Left filter panel - Hidden on mobile */}
        <aside className="hidden lg:flex flex-col w-[280px] shrink-0 border-r ">
          <div className="p-5 overflow-y-auto h-full">
            <FilterPanel
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Header */}
          <div className="p-4 lg:p-6shrink-0">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">DABS</h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Manage your construction projects and daily reports
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {/* Mobile Filter Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowMobileFilters(true)}
                >
                  <Filter className="h-4 w-4 mr-1.5" />
                  Filters
                </Button>
                {/* New Daily Briefing Button */}
                <Button className="whitespace-nowrap" size="sm">
                  <Plus className="h-4 w-4 mr-1.5" />
                  <span className="hidden sm:inline">New Daily Briefing</span>
                  <span className="sm:hidden">New</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Content area with scroll */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-6">
            {/* Report groups */}
            <div className="space-y-6 max-w-4xl">
              {Object.entries(groupedReports).map(([dateKey, dateReports]) => (
                <div key={dateKey}>
                  <h2 className="text-base font-semibold text-foreground mb-3">
                    {formatDateHeading(dateKey)}
                  </h2>
                  <div className="space-y-3">
                    {dateReports.map((report) => (
                      <ReportCard key={report.id} report={report} />
                    ))}
                  </div>
                </div>
              ))}

              {filteredReports.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">No briefings found matching your filters.</p>
                </div>
              )}
            </div>

            {/* Recently Opened - Mobile only */}
            <div className="mt-8 lg:hidden">
              <RecentReports />
            </div>
          </div>
        </div>

        {/* Right panel - Hidden on mobile and tablet */}
        <aside className="hidden xl:flex flex-col w-[300px] shrink-0 border-l ">
          <div className="p-5 overflow-y-auto h-full space-y-6">
            <ZoneFilter activeZone={activeZone} onZoneChange={setActiveZone} />
            <Separator />
            <RecentReports />
          </div>
        </aside>
      </div>
    </div>
  );
}
