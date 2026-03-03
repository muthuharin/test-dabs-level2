"use client";

import React from "react";
import { NotebookPen, MoreVertical } from "lucide-react";
import { recentReports } from "@/lib/constants";

export function RecentReports() {
  return (
    <div>
      <h3 className="text-sm font-semibold mb-3">Recently Opened Daily Briefings</h3>
      <div className="space-y-2">
        {recentReports.map((report) => (
          <div
            key={report.id}
            className="group flex items-start gap-3 rounded-lg border p-3 transition-all hover:shadow-sm hover:border-primary/20 cursor-pointer"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50 text-primary dark:bg-blue-950/40">
              <NotebookPen className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{report.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">{report.location}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-xs text-muted-foreground">Pages {report.pages}</span>
              <button className="flex h-6 w-6 items-center justify-center rounded text-muted-foreground hover:bg-accent opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
