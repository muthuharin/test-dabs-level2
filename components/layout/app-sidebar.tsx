"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  LayoutGrid,
  Building2,
  FolderKanban,
  CalendarDays,
  Settings,
  LogOut,
  ChevronRight,
  ChevronDown,
  X,
  Shield,
  Monitor,
  Globe,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { OrganizationSwitcher } from "./organization-switcher";
import { UserMenu } from "./user-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  subItems?: { label: string; href: string; icon: React.ElementType }[];
}
interface NavSection {
  title?: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: "Daily activity briefing",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
      { label: "Projects", href: "/projects", icon: FolderKanban },
      { label: "Zones", href: "/zones", icon: Building2 },
      { label: "Daily Briefing", href: "/daily-briefing", icon: CalendarDays },
      {
        label: "Settings",
        href: "/settings",
        icon: Settings,
        subItems: [
          { label: "Privacy setting", href: "/settings/privacy", icon: Shield },
          { label: "System setting", href: "/settings/system", icon: Monitor },
        ],
      },
    ],
  },
  {
    title: "Modules",
    items: [
      { label: "Irongate Web", href: "/modules/irongate-web", icon: Globe },
      { label: "CRM", href: "/modules/crm", icon: Users },
      { label: "Fatigue", href: "/modules/fatigue", icon: Zap },
    ],
  },
];

interface AppSidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AppSidebar({ isCollapsed, isMobileOpen, onCloseMobile }: AppSidebarProps) {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted before showing theme-dependent content
  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-expand Settings menu when on settings pages
  useEffect(() => {
    if (pathname.startsWith("/settings") && !expandedItems.includes("Settings")) {
      setExpandedItems((prev) => [...prev, "Settings"]);
    }
  }, [pathname, expandedItems]);

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/" || pathname === "/dashboard";
    if (href === "#") return false;
    if (href === "/settings") return pathname === "/settings";
    return pathname.startsWith(href);
  };

  const isParentActive = (item: NavItem) => {
    if (!item.subItems) return false;
    return item.subItems.some((sub) => pathname.startsWith(sub.href));
  };

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const parentActive = isParentActive(item);
    const isExpanded = expandedItems.includes(item.label);
    const hasSubItems = item.subItems && item.subItems.length > 0;

    if (isCollapsed) {
      // Collapsed view with tooltip
      return (
        <Tooltip key={item.label} delayDuration={0}>
          <TooltipTrigger asChild>
            <Link
              href={!hasSubItems ? item.href : "#"}
              onClick={(e) => {
                if (hasSubItems) {
                  e.preventDefault();
                  toggleExpanded(item.label);
                } else {
                  onCloseMobile();
                }
              }}
              className={cn(
                "flex items-center justify-center h-10 w-10 mx-auto rounded-lg transition-colors",
                active || parentActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
            </Link>
          </TooltipTrigger>
          <TooltipContent side="right" className="flex items-center gap-4">
            {item.label}
          </TooltipContent>
        </Tooltip>
      );
    }

    // Expanded view
    return (
      <div key={item.label}>
        {hasSubItems ? (
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleExpanded(item.label);
            }}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 mx-2 rounded-lg text-sm transition-colors group w-full",
              active || parentActive
                ? "bg-primary/10 text-primary font-medium"
                : "text-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="flex-1 text-left">{item.label}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                isExpanded && "rotate-180"
              )}
            />
          </button>
        ) : (
          <Link
            href={item.href}
            onClick={onCloseMobile}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 mx-2 rounded-lg text-sm transition-colors group",
              active
                ? "bg-primary/10 text-primary font-medium"
                : "text-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="flex-1">{item.label}</span>
            {!active && (
              <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </Link>
        )}

        {/* Sub-items */}
        {hasSubItems && isExpanded && !isCollapsed && (
          <div className="ml-6 mt-1 space-y-1">
            {item.subItems!.map((subItem) => {
              const SubIcon = subItem.icon;
              const subActive = isActive(subItem.href);
              return (
                <Link
                  key={subItem.href}
                  href={subItem.href}
                  onClick={onCloseMobile}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 mx-2 rounded-lg text-sm transition-colors",
                    subActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  )}
                >
                  <SubIcon className="h-4 w-4 shrink-0" />
                  <span>{subItem.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onCloseMobile} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-full flex-col bg-sidebar pl-2 text-sidebar-foreground border-sidebar-border transition-all duration-200 ease-in-out",
          isCollapsed ? "w-[50px]" : "w-[240px]",
          "hidden lg:flex",
          isMobileOpen && "!flex"
        )}
      >
        {/* Logo */}
        <div
          className={cn(
            "flex items-center gap-3 border-b border-sidebar-border px-4 h-14 shrink-0",
            isCollapsed && "justify-center px-0"
          )}
        >
          {!mounted ? (
            // Prevent hydration mismatch - show light mode logo during SSR
            isCollapsed ? (
              <Image 
                src="/logo-light-collapsed.png" 
                alt="Irongate Systems" 
                width={32}
                height={32}
                className="h-8 w-8"
              />
            ) : (
              <Image 
                src="/logo-light-expanded.png" 
                alt="Irongate Systems" 
                width={150}
                height={32}
                className="h-8 w-auto"
              />
            )
          ) : (
            // After mounting, show theme-appropriate logo
            isCollapsed ? (
              <Image 
                src={resolvedTheme === 'dark' ? '/logo-dark-collapsed.png' : '/logo-light-collapsed.png'}
                alt="Irongate Systems" 
                width={32}
                height={32}
                className="h-8 w-8"
              />
            ) : (
              <Image 
                src={resolvedTheme === 'dark' ? '/logo-dark-expanded.png' : '/logo-light-expanded.png'}
                alt="Irongate Systems" 
                width={150}
                height={38}
                className="h-12 w-auto mx-auto"
              />

            )
          )}
          {isMobileOpen && (
            <button
              onClick={onCloseMobile}
              className="ml-auto lg:hidden text-muted-foreground hover:text-foreground p-1"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Organization Switcher */}
        {/* {!isCollapsed && (
          <div className="border-b border-sidebar-border">
            <OrganizationSwitcher />
          </div>
        )} */}

 {/* Organization Switcher */}
        <div className=" py-3 border-b border-sidebar-border">
          <OrganizationSwitcher collapsed={isCollapsed} />
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-10">
            {navSections.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                {/* Section Title */}
                {section.title && !isCollapsed && (
                  <div className="px-3 mb-2">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {section.title}
                    </h3>
                  </div>
                )}
                
                {/* Section Separator for collapsed view */}
                {section.title && isCollapsed && sectionIndex > 0 && (
                  <div className="px-5 mb-2">
                    <Separator />
                  </div>
                )}
                
                {/* Section Items */}
                <div className="space-y-2">
                  {section.items.map(renderNavItem)}
                </div>
              </div>
            ))}
          </nav>
        </ScrollArea>

        {/* User Menu */}
        <div className="border-t border-sidebar-border py-3">
          <UserMenu collapsed={isCollapsed} />
        </div>
      </aside>
    </>
  );
}
