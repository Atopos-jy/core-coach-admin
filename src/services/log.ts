/**
 * 操作日志 API 服务
 */

import type { LogInfo, LogListParams } from '@/types';
import { http } from './request';

interface LogListData {
  list: LogInfo[];
  total: number;
  page: number;
  page_size: number;
}

/**
 * 获取操作日志列表（分页）
 */
export const getLogList = (params: LogListParams) => {
  return http.get<LogListData>('/admin/log/operations', params);
};

/**
 * 导出操作日志
 */
export const exportLogList = (params: LogListParams, filename?: string) => {
  return http.download('/admin/log/operations/export', params, filename);
};
