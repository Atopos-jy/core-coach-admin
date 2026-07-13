/** 流程信息 */
export interface FlowInfo {
  id: number;
  flow_id: string;
  description: string;
  type: number;
  status: number;
  image_need: number;
  step_count: number;
  created_at: string;
  updated_at: string;
}

/** 流程列表查询参数 */
export interface FlowListParams {
  page?: string;
  page_size?: string;
  status?: string;
  type?: string;
  description?: string;
}

/** 流程列表数据 */
export interface FlowListData {
  list: FlowInfo[];
  total: number;
  page: number;
  page_size: number;
}
