"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown, NotebookPen, FileCheck, FilePen, UserRound, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatSelectedDate } from "@/lib/utils";
import { Calendar } from "./calendar";
import { Separator } from "@/components/ui/separator";
import type { StatusFilter } from "@/types";

interface FilterPanelProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  activeFilter: StatusFilter;
  onFilterChange: (filter: StatusFilter) => void;
}

const statusFilters: { id: StatusFilter; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "All Briefings", icon: NotebookPen  },
  { id: "published", label: "Published", icon: FileCheck },
  { id: "draft", label: "Draft", icon: FilePen },
  { id: "created_by_me", label: "Created by me", icon: UserRound },
  { id: "shared_by_me", label: "Shared by me", icon: Share2 },
];

export function FilterPanel({ selectedDate, onDateChange, activeFilter, onFilterChange }: FilterPanelProps) {
  const [dateExpanded, setDateExpanded] = useState(true);

  return (
    <div className="space-y-5">
      {/* Date Filter */}
      <div>
        <button
          onClick={() => setDateExpanded(!dateExpanded)}
          className="flex w-full items-center justify-between mb-1"
        >
          <span className="text-sm font-semibold">Filter by Date</span>
          {dateExpanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        <p className="text-sm text-muted-foreground mb-3">
          {formatSelectedDate(selectedDate)}
        </p>
        {dateExpanded && <Calendar selectedDate={selectedDate} onSelect={onDateChange} />}
      </div>

      <Separator />

      {/* Status Filter */}
      <div>
        <h3 className="text-sm font-semibold mb-2">Filter by Status</h3>
        <div className="space-y-0.5">
          {statusFilters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => onFilterChange(filter.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                  isActive
                    ? "bg-blue-50 text-primary font-medium dark:bg-blue-950/40"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
