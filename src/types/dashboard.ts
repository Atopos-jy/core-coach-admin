// src/types/dashboard.ts

export interface DashboardStats {
  totalCoaches: number;
  levelDistribution: { name: string; value: number }[];
  todayActive: number;
  coachCountByStore: { name: string; value: number }[];
}
export interface QuickAction {
  icon: React.ReactNode;
  title: string;
  value: string;
  path: string;
}
export interface TimelineItem {
  event: string;
  time: string;
  state: string;
  username: string;
  avatar: string;
}
