/**
 * 技能流程(Flow)相关类型定义
 */

/** 技能流程信息 */
export interface FlowInfo {
  id: number;
  flow_id: string;
  description: string;
  /** 类型 */
  type: number;
  /** 状态 (0-禁用 1-启用) */
  status: number;
  /** 是否需要图片 (0-否 1-是) */
  image_need: number;
  /** 步骤数 */
  step_count: number;
  created_at: string;
  updated_at: string;
}

/** 分页查询技能列表 - 请求参数 */
export interface FlowListParams {
  page?: string;
  page_size?: string;
  status?: string;
  type?: string;
  [property: string]: any;
}

/** 分页查询技能列表 - 响应数据 */
export interface FlowListData {
  list: FlowInfo[];
  total: number;
  page: number;
  page_size: number;
}
