import { PageParams, PageResult } from './api';
import { UserInfo } from './user';

/**
 * 教练相关类型
 */

export interface CoachListParams extends PageParams {
  nickname?: string;
  phone?: string;
  storeId?: number;
  levelId?: number;
  registerTimeRange?: [string, string];
}

export type CoachListResponse = PageResult<UserInfo>;
