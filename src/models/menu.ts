/**
 * 菜单全局状态管理
 */

import { getMenuTree } from '@/services/menu';
import type { MenuInfo } from '@/types';
import { useState } from 'react';

export default function useMenuModel() {
  const [menuList, setMenuList] = useState<MenuInfo[]>([]);
  const [loading, setLoading] = useState(false);

  /**
   * 加载菜单树
   */
  const fetchMenuTree = async () => {
    if (menuList.length > 0) {
      return menuList;
    }

    setLoading(true);
    try {
      const res = await getMenuTree();
      const list = res.list || [];
      setMenuList(list);
      return list;
    } catch (error) {
      console.error('加载菜单树失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 刷新菜单树
   */
  const refreshMenuTree = async () => {
    setLoading(true);
    try {
      const res = await getMenuTree();
      const list = res.list || [];
      setMenuList(list);
      return list;
    } catch (error) {
      console.error('刷新菜单树失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 清空菜单列表
   */
  const clearMenuList = () => {
    setMenuList([]);
  };

  return {
    menuList,
    loading,
    fetchMenuTree,
    refreshMenuTree,
    clearMenuList,
  };
}
