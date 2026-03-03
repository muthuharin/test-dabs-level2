"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Building2, Trash2, FileText } from "lucide-react";
import type { Zone } from "@/types";

interface ZoneCardProps {
  zone: Zone;
  onDelete?: (id: string) => void;
}

export function ZoneCard({ zone, onDelete }: ZoneCardProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/zones/edit?id=${zone.id}`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when deleting
    onDelete?.(zone.id);
  };

  return (
    <div 
      onClick={handleClick}
      className="group relative rounded-xl border bg-card p-5 transition-all hover:shadow-md hover:border-primary/20 cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-primary dark:bg-blue-950/40">
            <Building2 className="h-3.5 w-3.5" />
          </div>
          <h3 className="text-sm font-semibold leading-tight">{zone.name}</h3>
        </div>
        <button
          onClick={handleDelete}
          className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{zone.description}</p>
      <div className="flex items-center gap-2 mt-4 pt-3 border-t">
        <FileText className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-xs text-muted-foreground">Reports {zone.reportsCount}</span>
      </div>
    </div>
  );
}
