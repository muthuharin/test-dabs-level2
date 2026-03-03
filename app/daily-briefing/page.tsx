"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  NotebookPen,
  MoreVertical,
  Search,
  CalendarDays,
  ChevronDown,
  Home,
  Building2,
  AlertTriangle,
  Construction,
  FileText,
} from "lucide-react";
import * as Popover from "@radix-ui/react-popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/dashboard/calendar";
import { cn } from "@/lib/utils";
import { Stepper } from "@/components/ui/stepper";
import { zones, recentDailyBriefings } from "@/lib/constants";

const templates = [
  {
    id: "blank",
    title: "Blank Canvas",
    description: "Start from scratch",
    icon: FileText,
  },
  {
    id: "blank-table",
    title: "Blank Table",
    description: "Start from table",
    icon: FileText,
  },
  {
    id: "house",
    title: "House Construction Zone",
    description: "Residential building with rooms and safety zones",
    icon: Home,
  },
  {
    id: "commercial",
    title: "Commercial Building",
    description: "Commercial building with annex",
    icon: Building2,
  },
  {
    id: "safety",
    title: "Safety Zone Layout",
    description: "Pre-defined hazard, safe, and restricted zones",
    icon: AlertTriangle,
  },
  {
    id: "road",
    title: "Road Construction",
    description: "Highway/road construction with traffic management",
    icon: Construction,
  },
];

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function CreateBriefingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [name, setName] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("blank");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateOpen, setDateOpen] = useState(false);
  const [zoneOpen, setZoneOpen] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});

  const filteredBriefings = useMemo(() => {
    if (!searchQuery.trim()) return recentDailyBriefings;
    const q = searchQuery.toLowerCase();
    return recentDailyBriefings.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.zone.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="h-full pr-4 pb-4">
      <div className="bg-background rounded border border-primary h-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 shrink-0">
          <h1 className="text-2xl font-bold tracking-tight">
            Create Daily Briefing
          </h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          <div className="flex flex-col lg:flex-row gap-8 h-full">
            {/* Left Column — Form */}
            <div className="flex flex-col flex-1">
              {/* Stepper */}
              <div className="mb-10">
                <Stepper currentStep={currentStep} totalSteps={2} />
              </div>

              {/* Step Content */}
              {currentStep === 1 ? (
                <div className="flex flex-col flex-1">
                  <div className="space-y-5 flex-1">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium mb-1.5">
                        Name
                      </label>
                      <Input
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (e.target.value.trim()) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        className={cn("max-w-md", errors.name && "border-destructive focus-visible:ring-destructive")}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>
                      )}
                    </div>

                    {/* Date Picker */}
                    <div>
                      <label className="block text-sm font-medium mb-1.5">
                        Select a Date
                      </label>
                      <Popover.Root open={dateOpen} onOpenChange={setDateOpen}>
                        <Popover.Trigger asChild>
                          <button className={cn(
                            "flex items-center gap-2 h-10 px-3 rounded-md border bg-background text-sm max-w-md w-full text-left hover:bg-accent transition-colors",
                            errors.date ? "border-destructive" : "border-input"
                          )}>
                            <CalendarDays className="h-4 w-4 text-muted-foreground" />
                            {selectedDate ? (
                              <span>{formatDate(selectedDate)}</span>
                            ) : (
                              <span className="text-muted-foreground">Select a date</span>
                            )}
                          </button>
                        </Popover.Trigger>
                        <Popover.Portal>
                          <Popover.Content
                            className="z-50 rounded-md border bg-popover p-4 shadow-md"
                            sideOffset={4}
                            align="start"
                          >
                            <Calendar
                              selectedDate={selectedDate ?? new Date()}
                              onSelect={(date) => {
                                setSelectedDate(date);
                                setErrors((prev) => ({ ...prev, date: undefined }));
                                setDateOpen(false);
                              }}
                            />
                          </Popover.Content>
                        </Popover.Portal>
                      </Popover.Root>
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-destructive">{errors.date}</p>
                      )}
                    </div>

                    {/* Zone Select */}
                    <div>
                      <label className="block text-sm font-medium mb-1.5">
                        Zone
                      </label>
                      <Popover.Root open={zoneOpen} onOpenChange={setZoneOpen}>
                        <Popover.Trigger asChild>
                          <button className="flex items-center justify-between h-10 px-3 rounded-md border border-input bg-background text-sm max-w-md w-full text-left hover:bg-accent transition-colors">
                            <span
                              className={cn(
                                !selectedZone && "text-muted-foreground"
                              )}
                            >
                              {selectedZone || "Select a zone"}
                            </span>
                            <ChevronDown className="h-4 w-4 text-muted-foreground" />
                          </button>
                        </Popover.Trigger>
                        <Popover.Portal>
                          <Popover.Content
                            className="z-50 rounded-md border bg-popover p-1 shadow-md w-[var(--radix-popover-trigger-width)]"
                            sideOffset={4}
                            align="start"
                          >
                            {zones.map((zone) => (
                              <button
                                key={zone.id}
                                className={cn(
                                  "flex w-full items-center rounded-sm px-3 py-2 text-sm hover:bg-accent transition-colors",
                                  selectedZone === zone.name &&
                                    "bg-accent font-medium"
                                )}
                                onClick={() => {
                                  setSelectedZone(zone.name);
                                  setZoneOpen(false);
                                }}
                              >
                                {zone.name}
                              </button>
                            ))}
                          </Popover.Content>
                        </Popover.Portal>
                      </Popover.Root>
                    </div>
                  </div>

                  {/* Step 1 Buttons */}
                  <div className="flex items-center gap-3 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => router.back()}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        const newErrors: { name?: string; date?: string } = {};
                        if (!name.trim()) newErrors.name = "Name is required.";
                        if (!selectedDate) newErrors.date = "Please select a date.";
                        if (Object.keys(newErrors).length > 0) {
                          setErrors(newErrors);
                          return;
                        }
                        setCurrentStep(2);
                      }}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col flex-1">
                  {/* Template Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 flex-1 content-start">
                    {templates.map((template) => {
                      const Icon = template.icon;
                      const isSelected = selectedTemplate === template.id;
                      return (
                        <button
                          key={template.id}
                          className={cn(
                            "flex flex-col items-center justify-center gap-2 rounded-lg border-2 p-4 text-center transition-colors hover:bg-accent/50",
                            isSelected
                              ? "border-primary bg-primary/5"
                              : "border-muted-foreground/20"
                          )}
                          onClick={() => setSelectedTemplate(template.id)}
                        >
                          <Icon className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm font-medium">
                            {template.title}
                          </span>
                          <span className="text-xs text-muted-foreground leading-tight">
                            {template.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 2 Buttons */}
                  <div className="flex items-center gap-3 mt-8">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                    >
                      Back
                    </Button>
                    <Button>Create</Button>
                  </div>
                </div>
              )}
            </div>

            {/* Vertical Separator */}
            <div className="hidden lg:block w-px bg-border self-stretch" />

            {/* Right Column — Recent Daily Briefings */}
            <div className="flex flex-col min-h-0 flex-1">
              <h2 className="text-lg font-semibold mb-4">
                Recent Daily Briefings
              </h2>

              {/* Search */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Briefings List */}
              <div className="flex-1 overflow-y-auto space-y-3">
                {filteredBriefings.map((briefing) => (
                  <Card
                    key={briefing.id}
                    className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-primary dark:bg-blue-950/40">
                        <NotebookPen className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm mb-1">
                          {briefing.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mb-2">
                          {briefing.zone}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Pages {briefing.pages}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
