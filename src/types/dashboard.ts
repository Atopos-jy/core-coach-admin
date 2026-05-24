// src/types/dashboard.ts

export interface DashboardStats {
  coach_count: number;
  today_active: number;
  paid_member_count: number;
  new_users_today: number;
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
