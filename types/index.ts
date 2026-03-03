export interface Organization {
  id: string;
  name: string;
  subtitle: string;
  color: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  initials: string;
}

export interface Collaborator {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  bgColor: string;
}

export type ReportStatus = "published" | "draft";

export interface Report {
  id: string;
  title: string;
  date: string;
  location: string;
  project: string;
  pages: number;
  status: ReportStatus;
  collaborators: Collaborator[];
  sharedBy?: string;
  zone?: string;
}

export interface Zone {
  id: string;
  name: string;
  description: string;
  reportsCount: number;
}

export interface RecentReport {
  id: string;
  title: string;
  location: string;
  pages: number;
}

export type StatusFilter =
  | "all"
  | "published"
  | "draft"
  | "created_by_me"
  | "shared_by_me";

export interface DailyBriefing {
  id: string;
  title: string;
  zone: string;
  pages: number;
}
