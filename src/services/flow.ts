/**
 * 技能流程(Flow) API 服务
 */

import type { FlowInfo, FlowListData, FlowListParams } from '@/types/flow';
import { http } from './request';

/**
 * 分页查询技能列表
 * @param {FlowListParams} params - 查询参数
 * @returns {Promise<FlowListData>} 流程列表数据
 */
export const getFlowList = (params: FlowListParams) => {
  return http.get<FlowListData>('/admin/flowIDManage/flows', params);
};

/**
 * 获取技能详情
 * @param {number} id - 技能ID
 * @returns {Promise<FlowInfo>} 流程详情
 */
export const getFlowDetail = (id: number) => {
  return http.get<FlowInfo>(`/admin/flowIDManage/flows/${id}`);
};

/**
 * 新增工作流
 * @param {Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>} data - 流程参数
 * @returns {Promise<{ id: number }>} 创建的流程ID
 */
export const createFlow = (
  data: Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>,
) => {
  return http.post<{ id: number }>('/admin/flowIDManage/flows', data);
};

/**
 * 编辑工作流
 * @param {number} id - 流程ID
 * @param {Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>} data - 更新字段
 * @returns {Promise<void>}
 */
export const updateFlow = (
  id: number,
  data: Omit<FlowInfo, 'id' | 'created_at' | 'updated_at'>,
) => {
  return http.put(`/admin/flowIDManage/flows/${id}`, data);
};

/**
 * 更新工作流启用状态
 * @param {number} id - 流程ID
 * @param {number} status - 状态值
 * @returns {Promise<{ id: number; status: number }>} 更新结果
 */
export const updateFlowStatus = (id: number, status: number) => {
  return http.put<{ id: number; status: number }>(
    `/admin/flowIDManage/flows/${id}/status`,
    { status },
  );
};

/**
 * 删除工作流
 * @param {number} id - 流程ID
 * @returns {Promise<void>}
 */
export const deleteFlow = (id: number) => {
  return http.delete(`/admin/flowIDManage/flows/${id}`);
};
