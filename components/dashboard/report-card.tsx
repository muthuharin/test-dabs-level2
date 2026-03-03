"use client";

import React from "react";
import { MoreVertical, NotebookPen, Copy, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Report } from "@/types";

interface ReportCardProps {
  report: Report;
}

export function ReportCard({ report }: ReportCardProps) {
  return (
    <div className="group relative rounded-xl border bg-card p-4 transition-all hover:shadow-md hover:border-primary/20">
      <div className="flex items-start gap-3">
        {/* Report icon */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-primary dark:bg-blue-950/40">
          <NotebookPen className="h-5 w-5" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-foreground leading-tight pr-2">
              {report.title}
            </h3>
            <div className="flex items-center gap-2 shrink-0">
              <Badge variant={report.status === "published" ? "published" : "draft"}>
                {report.status === "published" ? "PUBLISHED" : "DRAFT"}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent transition-colors outline-none">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[160px]">
                  <DropdownMenuItem className="cursor-pointer">
                    <Copy className="mr-2 h-4 w-4" />
                    Create a copy
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-0.5">
            {report.location} , {report.project}
          </p>

          {/* Footer */}
          <div className="flex items-center gap-3 mt-3">
            <span className="text-xs text-muted-foreground">Pages {report.pages}</span>

            {/* Collaborator avatars */}
            <div className="flex items-center -space-x-1.5">
              {report.collaborators.map((collab) => (
                <Avatar key={collab.id} className={cn("h-6 w-6 ring-2 ring-card", collab.bgColor)}>
                  <AvatarFallback className={cn("text-white text-[9px] font-bold", collab.bgColor)}>
                    {collab.initials}
                  </AvatarFallback>
                </Avatar>
              ))}
            </div>

            {report.sharedBy && (
              <span className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">
                Shared by {report.sharedBy}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
