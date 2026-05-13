/**
 * 菜单管理相关 API
 */

import type { MenuInfo, MenuListParams } from '@/types';
import { http } from './request';

/**
 * 获取菜单列表
 */
export const getMenuList = (params?: MenuListParams) => {
  return http.get<MenuInfo[]>('/menu/list', { params });
};

/**
 * 创建菜单
 */
export const createMenu = (data: Partial<MenuInfo>) => {
  return http.post<void>('/menu/create', data);
};

/**
 * 更新菜单
 */
export const updateMenu = (data: Partial<MenuInfo>) => {
  return http.put<void>('/menu/update', data);
};

/**
 * 删除菜单
 */
export const deleteMenu = (id: number) => {
  return http.delete<void>(`/menu/${id}`);
};

/**
 * 更新菜单排序
 */
export const updateMenuSort = (data: { id: number; sort: number }) => {
  return http.put<void>('/menu/updateSort', data);
};
