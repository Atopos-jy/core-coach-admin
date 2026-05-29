/**
 * 数据看板 API 服务
 * 提供首页统计数据、动态时间线查询能力
 */

import type { DashboardStats, TimelineItem } from '@/types';
import { http } from './request';

/**
 * 获取看板统计数据
 * @description 返回教练总数、等级分布、今日活跃、门店教练数量等统计
 * @returns {Promise<DashboardStats>} 看板统计数据
 */
export const getDashboardStats = () => {
  return http.get<DashboardStats>('/admin/dashboard/status');
};

/**
 * 获取动态时间线
 * @description 返回最近操作事件列表，用于首页时间线展示
 * @returns {Promise<TimelineItem[]>} 时间线事件列表
 */
export const getDashboardTimeline = () => {
  return http.get<TimelineItem[]>('/admin/dashboard/timeline');
};
