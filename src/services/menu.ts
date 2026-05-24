/**
 * 菜单管理相关 API
 */

import type {
  ApiPermissionItem,
  CreateMenuParams,
  MenuTreeResponse,
  UpdateMenuParams,
} from '@/types';
import { http } from './request';

/**
 * 获取菜单树
 */
export const getMenuTree = () => {
  return http.get<MenuTreeResponse>('/menus/tree');
};

/**
 * 创建菜单
 */
export const createMenu = (data: CreateMenuParams) => {
  return http.post<void>('/menus', data);
};

/**
 * 更新菜单
 */
export const updateMenu = (id: number, data: UpdateMenuParams) => {
  return http.put<void>(`/menus/${id}`, data);
};

/**
 * 删除菜单
 */
export const deleteMenu = (id: number) => {
  return http.delete<void>(`/menus/${id}`);
};

/**
 * 更新菜单排序
 */
export const updateMenuSort = (id: number, sort: number) => {
  return http.put<void>(`/menus/${id}/sort`, { sort });
};

/**
 * 根据菜单 ID 查询关联的 API 权限列表
 */
export const getMenuPermissions = (id: number) => {
  return http.get<ApiPermissionItem[]>(`/menus/${id}/permissions`);
};
