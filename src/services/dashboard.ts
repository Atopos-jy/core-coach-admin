import type { DashboardStats } from '@/types';
import { http } from './request';

/**
 * 获取仪表盘统计数据
 */
export const getDashboardStats = () => {
  return http.get<DashboardStats>('/dashboard/stats');
};
