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
 * @param {LogListParams} params - 查询参数
 * @returns {Promise<LogListData>} 日志列表数据
 */
export const getLogList = (params: LogListParams) => {
  return http.get<LogListData>('/admin/log/list', params);
};
