// src/services/dashboard.ts
import type { DashboardStats, TimelineItem } from '@/types';
import { http } from './request';

export const getDashboardStats = () => {
  return http.get<DashboardStats>(
    'http://127.0.0.1:4523/m1/8210003-7970088-default/dashboard/status',
  );
};
export const getDashboardTimeline = () => {
  return http.get<TimelineItem[]>('/dashboard/timeline');
};
