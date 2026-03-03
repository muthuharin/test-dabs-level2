"use client";

import { NotebookPen, MoreVertical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Briefing {
  id: string;
  dayOfWeek: string;
  date: string;
  pages: number;
}

interface RecentBriefingsListProps {
  zoneName: string;
}

// Mock data - replace with actual API call
const mockBriefings: Briefing[] = [
  {
    id: "1",
    dayOfWeek: "Friday",
    date: "February 13, 2026",
    pages: 15,
  },
  {
    id: "2",
    dayOfWeek: "Thursday",
    date: "February 12, 2026",
    pages: 12,
  },
  {
    id: "3",
    dayOfWeek: "Wednesday",
    date: "February 11, 2026",
    pages: 18,
  },
  {
    id: "4",
    dayOfWeek: "Tuesday",
    date: "February 10, 2026",
    pages: 14,
  },
];

export function RecentBriefingsList({ zoneName }: RecentBriefingsListProps) {
  // TODO: Fetch actual briefings data based on zoneName
  const briefings = mockBriefings;

  if (briefings.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <NotebookPen className="h-12 w-12 mx-auto mb-3 opacity-50" />
        <p>No recent briefings found</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {briefings.map((briefing) => (
        <Card
          key={briefing.id}
          className="p-4 hover:bg-accent/50 transition-colors cursor-pointer"
        >
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-primary dark:bg-blue-950/40">
              <NotebookPen className="h-4 w-4" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm mb-1">
                Daily Briefing - {briefing.dayOfWeek}, {briefing.date}
              </h3>
              <p className="text-xs text-muted-foreground mb-2">
                {zoneName}
              </p>
              <p className="text-xs text-muted-foreground">
                Pages {briefing.pages}
              </p>
            </div>

            {/* Menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                // TODO: Implement menu actions
              }}
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}