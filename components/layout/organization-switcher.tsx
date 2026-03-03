"use client";

import React, { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { organizations } from "@/lib/constants";
import type { Organization } from "@/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface OrganizationSwitcherProps {
  collapsed?: boolean;
}

export function OrganizationSwitcher({ collapsed }: OrganizationSwitcherProps) {
  const [selected, setSelected] = useState<Organization>(organizations[0]);

  if (collapsed) {
    return (
      <div className="flex justify-center px-2 py-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="outline-none hover:opacity-80 transition-opacity">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded text-white cursor-pointer",
                  selected.color
                )}
              >
                <span className="flex h-7 w-7 pb-1 items-center justify-center rounded text-white text-[30px]">⌘</span>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="right" className="w-[260px]" sideOffset={8}>
            <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold">
              Projects
            </DropdownMenuLabel>
            {organizations.map((org) => (
              <DropdownMenuItem key={org.id} onClick={() => setSelected(org)} className="gap-3 cursor-pointer">
                <div className={cn("flex h-7 w-7 pb-1 items-center justify-center rounded text-white text-[30px]", org.color)}>
                  ⌘
                </div>
                <span>{org.name}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <div className="px-3 py-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-accent transition-colors outline-none">
            <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded text-white",
                  selected.color
                )}
              >
              <span className="flex h-7 w-7 pb-1 items-center justify-center rounded text-white text-[30px]">⌘</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{selected.name}</p>
              <p className="text-xs text-muted-foreground truncate">{selected.subtitle}</p>
            </div>
            <ChevronsUpDown className="h-4 w-4 text-muted-foreground shrink-0" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-[260px] ml-32" sideOffset={2}>
          <DropdownMenuLabel className="text-xs text-muted-foreground font-semibold">
            Projects
          </DropdownMenuLabel>
          {organizations.map((org) => (
            <DropdownMenuItem key={org.id} onClick={() => setSelected(org)} className="gap-3 cursor-pointer">
              <div className={cn("flex h-7 w-7 pb-1 items-center justify-center rounded text-white text-[30px]", org.color)}>
                ⌘
              </div>
              <span>{org.name}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}