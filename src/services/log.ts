/**
 * 操作日志 API 服务
 * 提供操作日志列表查询、日志导出能力
 */

import type { LogInfo, LogListParams } from '@/types';
import { http } from './request';

/**
 * 获取操作日志列表（分页）
 * @param {LogListParams} params - 查询参数
 * @returns {Promise<{ list: LogInfo[]; total: number }>} 日志列表数据
 */
export const getLogList = (params: LogListParams) => {
  return http.get<{ list: LogInfo[]; total: number }>('/log/list', params);
};

/**
 * 导出操作日志
 * @param {LogListParams} params - 筛选条件
 * @param {string} [filename] - 下载文件名
 * @returns {Promise<void>}
 */
export const exportLogList = (params: LogListParams, filename?: string) => {
  return http.download('/log/export', params, filename);
};
