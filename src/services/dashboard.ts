// src/services/dashboard.ts
import type { DashboardStats, TimelineItem } from '@/types';
import { http } from './request';

export const getDashboardStats = () => {
  return http.get<DashboardStats>('/dashboard/status');
};
export const getDashboardTimeline = () => {
  return http.get<TimelineItem[]>('/dashboard/timeline');
};
