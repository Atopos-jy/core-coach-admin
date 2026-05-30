/**
 * 数据看板 API 服务
 * 提供首页统计数据查询能力
 */

import type { DashboardStats } from '@/types';
import { http } from './request';

/**
 * 获取看板统计数据
 * @description 返回教练总数、等级分布、今日活跃、门店教练数量等统计
 * @returns {Promise<DashboardStats>} 看板统计数据
 */
export const getDashboardStats = () => {
  return http.get<DashboardStats>('/admin/dashboard/status');
};
