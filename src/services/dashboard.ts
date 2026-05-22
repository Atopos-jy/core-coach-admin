// src/services/dashboard.ts
import type { DashboardStats, TimelineItem } from '@/types';
import { http } from './request';

export const getDashboardStats = () => {
  return http.get<DashboardStats>(
    'http://192.168.10.7:8083/api/v1/dashboard/status',
  );
};
export const getDashboardTimeline = () => {
  return http.get<TimelineItem[]>('/dashboard/timeline');
};
