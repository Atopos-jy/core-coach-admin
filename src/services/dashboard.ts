/**
 * 数据看板 API 服务
 * 提供首页统计数据查询能力
 */

import type { DashboardStats, LogListData, LogListParams } from '@/types';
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
 * 获取操作日志时间线
 * @description 获取操作日志列表，支持按日期、操作人、操作方法、资源类型等条件筛选
 * @param {number} params.page - 页码（可选，默认：1）
 * @param {number} params.page_size - 每页条数（可选，默认：20）
 */
export const getTimeline = (params?: LogListParams) => {
  // 过滤掉 undefined 和 null 的参数
  const cleanParams = params
    ? Object.fromEntries(
        Object.entries(params).filter(
          ([, value]) => value !== undefined && value !== null && value !== '',
        ),
      )
    : undefined;

  return http.get<LogListData>('/admin/dashboard/timeline', cleanParams);
};
