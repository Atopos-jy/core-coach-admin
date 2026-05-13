import { PageParams, PageResult } from './api';
import { UserInfo } from './user';

/**
 * 教练相关类型
 */

export interface CoachListParams extends PageParams {
  nickname?: string;
  tagId?: number; // 会员标签筛选
  status?: number; // 状态筛选
  createdAtRange?: [string, string]; // 创建时间范围
}

export type CoachListResponse = PageResult<UserInfo>;
