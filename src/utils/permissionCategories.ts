/**
 * 权限分组映射 — 从菜单数据动态构建
 * category 值 = 菜单 id，分组名 = 菜单 name
 */

import type { AuthMenuItem } from '@/types/login';
import { getUserInfo } from '@/utils/storage';

/** 递归拍平菜单树，收集所有菜单项 */
function flattenMenus(menus: AuthMenuItem[]): AuthMenuItem[] {
  const result: AuthMenuItem[] = [];
  for (const menu of menus) {
    result.push(menu);
    if (menu.children?.length) {
      result.push(...flattenMenus(menu.children));
    }
  }
  return result;
}

/** 从 localStorage 中的菜单数据构建 category 映射 */
export function getCategoryMap(): Record<number, string> {
  const info = getUserInfo<{ menus?: AuthMenuItem[] }>();
  const menus = info?.menus || [];
  const map: Record<number, string> = {};
  for (const menu of flattenMenus(menus)) {
    map[menu.id] = menu.name;
  }
  return map;
}

/**
 * 获取分组名称
 */
export const getCategoryName = (id: number): string => {
  const map = getCategoryMap();
  return map[id] || `未知分组(${id})`;
};

/**
 * 获取分组选项列表（用于 Select）
 */
export const getCategoryOptions = () => {
  const map = getCategoryMap();
  return Object.entries(map).map(([id, name]) => ({
    label: name,
    value: Number(id),
  }));
};
