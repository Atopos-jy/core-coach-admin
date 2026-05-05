/**
 * 日志相关 API
 */

import type { LogInfo, LogListParams } from '@/types';
import { http } from './request';

/**
 * 获取日志列表
 */
export const getLogList = (params: LogListParams) => {
  return http.get<{ list: LogInfo[]; total: number }>('/log/list', params);
};

/**
 * 导出日志列表
 */
export const exportLogList = (params: LogListParams, filename?: string) => {
  return http.download('/log/export', params, filename);
};
