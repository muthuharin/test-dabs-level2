"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface CalendarProps {
  selectedDate: Date;
  onSelect: (date: Date) => void;
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function Calendar({ selectedDate, onSelect }: CalendarProps) {
  const [viewMonth, setViewMonth] = useState(
    new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
  );

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const isSelected = (day: number) =>
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === month &&
    selectedDate.getFullYear() === year;

  const cells: React.ReactNode[] = [];

  // Previous month trailing
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push(
      <div key={`p${i}`} className="flex items-center justify-center h-8 w-8 text-xs text-muted-foreground/30">
        {prevMonthDays - i}
      </div>
    );
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(
      <button
        key={d}
        onClick={() => onSelect(new Date(year, month, d))}
        className={cn(
          "flex items-center justify-center h-8 w-8 text-xs rounded-full transition-colors hover:bg-accent",
          isSelected(d) && "bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
        )}
      >
        {d}
      </button>
    );
  }

  // Next month leading
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push(
      <div key={`n${d}`} className="flex items-center justify-center h-8 w-8 text-xs text-muted-foreground/30">
        {d}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => setViewMonth(new Date(year, month - 1, 1))}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium">
          {MONTH_NAMES[month]} {year}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => setViewMonth(new Date(year, month + 1, 1))}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid grid-cols-7 mb-1">
        {DAY_NAMES.map((d) => (
          <div key={d} className="flex items-center justify-center h-8 w-8 text-xs font-medium text-muted-foreground">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">{cells}</div>
    </div>
  );
}
