import { PageParams } from './api';

/**
 * 系统日志相关类型
 */

export interface LogInfo {
  id: number;
  operator: string;
  operatorId: number;
  actionType: string;
  targetType: string;
  targetName: string;
  detail: string;
  createTime: string;
}

export interface LogListParams extends PageParams {
  actionType?: string;
  operator?: string;
  timeRange?: [string, string];
}
