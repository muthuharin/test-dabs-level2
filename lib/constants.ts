import type { Organization, User, Report, Zone, RecentReport, DailyBriefing } from "@/types";

export const currentUser: User = {
  id: "u1",
  name: "Brian",
  email: "name@exampale.com",
  initials: "BR",
};

export const organizations: Organization[] = [
  { id: "org1", name: "Lotus Heights Residential Complex", subtitle: "Irongate system", color: "bg-blue-500" },
  { id: "org2", name: "Colombo City Tower Development", subtitle: "Irongate system", color: "bg-pink-500" },
];

// Zone filter options with descriptions
export const zoneFilterOptions = [
  { 
    name: "All Zones", 
    description: "All zones of the organization are included here.",
    icon: "building" 
  },
  { 
    name: "Equipment Storage Yard", 
    description: "This Zone is created based on the Lotus Heights Residential Complex",
    icon: "building" 
  },
  { 
    name: "Service Core & Utilities Zone", 
    description: "This Zone is created based on the Lotus Heights Residential Complex",
    icon: "building" 
  },
  { 
    name: "Colombo 05, building", 
    description: "This Zone is created based on the Lotus Heights Residential Complex",
    icon: "building" 
  },
];


export const zones: Zone[] = [
  { id: "z1", name: "Basement & Parking Zone", description: "This Zone is created based on the Lotus Heights Residential Complex", reportsCount: 10 },
  { id: "z2", name: "Equipment Storage Yard", description: "This Zone is created based on the Lotus Heights Residential Complex", reportsCount: 10 },
  { id: "z3", name: "Service Core & Utilities Zone", description: "This Zone is created based on the Lotus Heights Residential Complex", reportsCount: 10 },
  { id: "z4", name: "Colombo 05, School building", description: "This Zone is created based on the Lotus Heights Residential Complex", reportsCount: 10 },
  { id: "z5", name: "Basement & Parking Zone", description: "This Zone is created based on the Lotus Heights Residential Complex", reportsCount: 10 },
  { id: "z6", name: "Equipment Storage Yard", description: "This Zone is created based on the Lotus Heights Residential Complex", reportsCount: 10 },
];

export const reports: Report[] = [
  {
    id: "r1", title: "Daily Briefing - Tuesday, January 08, 2026", date: "2026-01-08",
    location: "Colombo 03", project: "Hotel Project", pages: 4, status: "draft",
    collaborators: [
      { id: "c1", name: "Alice", initials: "AL", bgColor: "bg-amber-400" },
      { id: "c2", name: "Dan", initials: "D", bgColor: "bg-orange-400" },
    ],
    sharedBy: "Emma", zone: "Equipment Storage Yard",
  },
  {
    id: "r2", title: "Daily Briefing - Tuesday, January 08, 2026", date: "2026-01-08",
    location: "Colombo 03", project: "Hotel Project", pages: 4, status: "published",
    collaborators: [{ id: "c1", name: "Alice", initials: "AL", bgColor: "bg-amber-400" }],
    zone: "Service Core & Utilities Zone",
  },
  {
    id: "r3", title: "Daily Briefing - Tuesday, January 08, 2026", date: "2026-01-07",
    location: "Colombo 03", project: "Hotel Project", pages: 4, status: "published",
    collaborators: [
      { id: "c3", name: "Emma S", initials: "ES", bgColor: "bg-emerald-500" },
      { id: "c1", name: "Alice", initials: "AL", bgColor: "bg-amber-400" },
    ],
    sharedBy: "Shashi", zone: "Equipment Storage Yard",
  },
  {
    id: "r4", title: "Daily Briefing - Tuesday, January 08, 2026", date: "2026-01-07",
    location: "Colombo 03", project: "Hotel Project", pages: 4, status: "draft",
    collaborators: [
      { id: "c1", name: "Alice", initials: "AL", bgColor: "bg-amber-400" },
      { id: "c2", name: "Dan", initials: "D", bgColor: "bg-orange-400" },
    ],
    sharedBy: "Emma", zone: "Colombo 05, building",
  },
  {
    id: "r5", title: "Daily Briefing - Tuesday, January 08, 2026", date: "2026-01-07",
    location: "Colombo 03", project: "Hotel Project", pages: 4, status: "published",
    collaborators: [{ id: "c1", name: "Alice", initials: "AL", bgColor: "bg-amber-400" }],
    zone: "Service Core & Utilities Zone",
  },
];

export const recentReports: RecentReport[] = [
  { id: "rr1", title: "Daily Briefing - Wednesday, ...", location: "Colombo 03 , Hotel Project", pages: 15 },
  { id: "rr2", title: "Daily Briefing - Wednesday, ...", location: "Colombo 05, building", pages: 15 },
  { id: "rr3", title: "Daily Briefing - Wednesday, ...", location: "Equipment Storage Yard", pages: 15 },
];

export const recentDailyBriefings: DailyBriefing[] = [
  { id: "db1", title: "Daily Briefing - Wednesday, January 12, 2026", zone: "Basement & Parking Zone", pages: 15 },
  { id: "db2", title: "Daily Briefing - Wednesday, January 12, 2026", zone: "Basement & Parking Zone", pages: 15 },
  { id: "db3", title: "Daily Briefing - Wednesday, January 12, 2026", zone: "Equipment Storage Yard", pages: 15 },
  { id: "db4", title: "Daily Briefing - Wednesday, January 12, 2026", zone: "Colombo 05, building", pages: 15 },
];
