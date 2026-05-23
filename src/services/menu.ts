/**
 * 菜单管理相关 API
 */

import type { CreateMenuParams, MenuInfo, UpdateMenuParams } from '@/types';
import { http } from './request';

/**
 * 获取菜单树
 */
export const getMenuTree = () => {
  return http.get<MenuInfo[]>('/menus/tree');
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
