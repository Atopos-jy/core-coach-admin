/**
 * 动作相关类型定义
 */

/** 动作信息 */
export interface ActionInfo {
  id: number;
  action_name: string;
  image_url: string;
  video_url: string;
  status: number;
  created_at: string;
}

/** 新增动作请求参数 */
export interface CreateActionParams {
  action_name: string;
  image_url: string;
  video_url: string;
  status: number;
}

/** 动作列表查询参数 */
export interface ActionListParams {
  page: number;
  page_size: number;
  action_name?: string;
  status?: number;
}

/** 动作列表响应 */
export interface ActionListResponse {
  total: number;
  list: ActionInfo[];
}
