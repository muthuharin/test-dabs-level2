"use client";

import React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FilterPanel } from "@/components/dashboard/filter-panel";
import { ZoneFilter } from "@/components/dashboard/zone-filter";
import type { StatusFilter } from "@/types";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  activeFilter: StatusFilter;
  onFilterChange: (filter: StatusFilter) => void;
  activeZone: string;
  onZoneChange: (zone: string) => void;
}

export function MobileFilterDrawer({
  isOpen,
  onClose,
  selectedDate,
  onDateChange,
  activeFilter,
  onFilterChange,
  activeZone,
  onZoneChange,
}: MobileFilterDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 lg:hidden"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-full max-w-md bg-white dark:bg-gray-900 z-50 overflow-y-auto lg:hidden shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filter Content */}
        <div className="p-4 space-y-6">
          {/* Date Filter */}
          <FilterPanel
            selectedDate={selectedDate}
            onDateChange={onDateChange}
            activeFilter={activeFilter}
            onFilterChange={onFilterChange}
          />

          {/* Zone Filter */}
          <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
            <ZoneFilter activeZone={activeZone} onZoneChange={onZoneChange} />
          </div>
        </div>

        {/* Footer (optional - for apply/clear actions) */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4">
          <Button onClick={onClose} className="w-full">
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
}
