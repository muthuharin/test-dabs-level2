"use client";

import React from "react";
import { Building2, Warehouse } from "lucide-react";
import { cn } from "@/lib/utils";
import { zoneFilterOptions } from "@/lib/constants";

interface ZoneFilterProps {
  activeZone: string;
  onZoneChange: (zone: string) => void;
}

export function ZoneFilter({ activeZone, onZoneChange }: ZoneFilterProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "warehouse":
        return Warehouse;
      case "building":
      default:
        return Building2;
    }
  };

  return (
    <div>
      <h3 className="text-sm font-semibold mb-3">Filter by Zone:</h3>
      <div className="space-y-0.5">
        {zoneFilterOptions.map((zone) => {
          const isActive = activeZone === zone.name;
          const Icon = getIcon(zone.icon);
          
          return (
            <button
              key={zone.name}
              onClick={() => onZoneChange(zone.name)}
              className={cn(
                "flex w-full items-start gap-2 rounded-lg px-3 py-2.5 text-sm text-left transition-colors",
                isActive
                  ? "bg-blue-50 border border-blue-200 dark:bg-blue-950/30 dark:border-blue-800"
                  : "hover:bg-accent border border-transparent"
              )}
            >
              <div className="flex-1 min-w-0">
                <span className={cn("block", isActive && "font-medium text-primary")}>
                  {zone.name}
                </span>
                {isActive && (
                  <span className="text-xs text-muted-foreground mt-0.5 block">
                    {zone.description}
                  </span>
                )}
              </div>
              {isActive && (
                <Icon className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
