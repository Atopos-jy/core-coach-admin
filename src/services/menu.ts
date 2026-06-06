/**
 * 菜单管理 API 服务
 * 提供菜单树查询、菜单 CRUD、排序、权限关联能力
 */

import type {
  ApiPermissionItem,
  CreateMenuParams,
  MenuTreeResponse,
  UpdateMenuParams,
} from '@/types';
import { http } from './request';

/**
 * 获取完整菜单树
 * @description 返回层级结构的菜单数据，支持按 keyword 搜索过滤
 * @param {Object} [params] - 查询参数
 * @param {string} [params.keyword] - 搜索关键词
 * @param {number} [params.status] - 菜单状态
 * @returns {Promise<MenuTreeResponse>} 菜单树数据
 */
export const getMenuTree = (params?: { keyword?: string; status?: number }) => {
  return http.get<MenuTreeResponse>('/menus/tree', params);
};

/**
 * 创建菜单
 * @param {CreateMenuParams} data - 菜单参数
 * @returns {Promise<void>}
 */
export const createMenu = (data: CreateMenuParams) => {
  return http.post<void>('/menus', data);
};

/**
 * 更新菜单
 * @param {number} id - 菜单ID
 * @param {UpdateMenuParams} data - 需要更新的字段（部分更新）
 * @returns {Promise<void>}
 */
export const updateMenu = (id: number, data: UpdateMenuParams) => {
  return http.put<void>(`/menus/${id}`, data);
};

/**
 * 删除菜单
 * @param {number} id - 菜单ID
 * @returns {Promise<void>}
 */
export const deleteMenu = (id: number) => {
  return http.delete<void>(`/menus/${id}`);
};

/**
 * 根据菜单ID查询关联的 API 权限列表
 * @param {number} id - 菜单ID
 * @returns {Promise<ApiPermissionItem[]>} 该菜单关联的 API 权限列表
 */
export const getMenuPermissions = (id: number) => {
  return http.get<ApiPermissionItem[]>(`/menus/${id}/permissions`);
};

/**
 * 修改菜单状态
 * @param {number} id - 菜单ID
 * @param {0 | 1} status - 目标状态（0=禁用，1=启用）
 * @returns {Promise<void>}
 */
export const updateMenuStatus = (id: number, status: 0 | 1) => {
  return http.patch<void>(`/menus/${id}/status`, { status });
};
