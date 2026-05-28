/**
 * 技能流程(Flow) API 服务
 */

import type { FlowInfo, FlowListData, FlowListParams } from '@/types/flow';
import { http } from './request';

/**
 * 分页查询技能列表
 * @param params 查询参数
 */
export const getFlowList = (params: FlowListParams) => {
  return http.get<FlowListData>('/flowIDManage/flows', params);
};

/**
 * 获取技能详情
 * @param id 技能ID
 */
export const getFlowDetail = (id: number) => {
  return http.get<FlowInfo>(`/flowIDManage/flows/${id}`);
};

/**
 * 新增工作流
 */
export const createFlow = (
  data: Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>,
) => {
  return http.post<{ id: number }>('/flowIDManage/flows', data);
};

/**
 * 编辑工作流
 */
export const updateFlow = (
  id: number,
  data: Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>,
) => {
  return http.put(`/flowIDManage/flows/${id}`, data);
};

/**
 * 更新工作流启用状态
 */
export const updateFlowStatus = (id: number, status: number) => {
  return http.put<{ id: number; status: number }>(
    `/flowIDManage/flows/${id}/status`,
    { status },
  );
};

/**
 * 删除工作流
 */
export const deleteFlow = (id: number) => {
  return http.delete(`/flowIDManage/flows/${id}`);
};
