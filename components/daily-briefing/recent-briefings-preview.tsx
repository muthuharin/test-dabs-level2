"use client";

import React, { useState, useMemo } from "react";
import { NotebookPen, Search, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { recentDailyBriefings } from "@/lib/constants";

export function RecentBriefingsPreview() {
  const [searchQuery, setSearchQuery] = useState("");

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
    <div className="flex flex-col min-h-0 flex-1">
      <h2 className="text-lg font-semibold mb-4">Recent Daily Briefings</h2>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search"
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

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
                <h3 className="font-medium text-sm mb-1">{briefing.title}</h3>
                <p className="text-xs text-muted-foreground mb-2">{briefing.zone}</p>
                <p className="text-xs text-muted-foreground">Pages {briefing.pages}</p>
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
  );
}
