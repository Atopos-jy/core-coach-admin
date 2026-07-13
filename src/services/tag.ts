/**
 * 会员标签（等级）管理 API 服务
 * 提供会员标签 CRUD、状态管理、一键转移能力
 */

import type {
  CreateTagParams,
  CreateTagResponse,
  EditTagParams,
  EditTagResponse,
  TagParams,
  TagResponse,
  TransferTagParams,
  TransferTagResponse,
  UpdateTagResponse,
} from '@/types';
import { http } from './request';

/**
 * 获取会员标签列表（分页）
 * @param {TagParams} params - 查询参数
 * @returns {Promise<TagResponse>} 标签列表数据
 */
export const getTagList = (params: TagParams) => {
  return http.get<TagResponse>('/admin/tags/list', params);
};

/**
 * 创建会员标签
 * @param {CreateTagParams} data - 标签参数
 * @returns {Promise<CreateTagResponse>} 创建结果
 */
export const createTag = (data: CreateTagParams) => {
  return http.post<CreateTagResponse>('/admin/tags/tag', data);
};

/**
 * 编辑会员标签
 * @param {string} code - 标签标识
 * @param {EditTagParams} data - 更新字段
 * @returns {Promise<EditTagResponse>} 编辑结果
 */
export const editTag = (code: string, data: EditTagParams) => {
  return http.put<EditTagResponse>(`/admin/tags/${code}`, data);
};

/**
 * 更新会员标签状态
 * @param {string} code - 标签标识
 * @param {{ status: number }} data - 状态参数
 * @returns {Promise<UpdateTagResponse>} 更新结果
 */
export const updateTagStatus = (code: string, data: { status: number }) => {
  return http.patch<UpdateTagResponse>(`/admin/tags/${code}/status`, data);
};

/**
 * 删除会员标签
 * @param {string} code - 标签标识
 * @returns {Promise<void>}
 */
export const deleteTag = (code: string) => {
  return http.delete<void>(`/admin/tags/${code}`);
};

/**
 * 一键转移会员标签
 * @param {TransferTagParams} data - 转移参数
 * @returns {Promise<TransferTagResponse>} 转移结果
 */
export const transferTag = (data: TransferTagParams) => {
  return http.put<TransferTagResponse>('/admin/tags/transfer', data);
};
