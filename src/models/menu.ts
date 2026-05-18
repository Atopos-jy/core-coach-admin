/**
 * 菜单全局状态管理
 */
import { getMenuList } from '@/services/menu';
import type { MenuInfo } from '@/types';
import { useState } from 'react';

export default function useMenuModel() {
  const [menuList, setMenuList] = useState<MenuInfo[]>([]);
  const [loading, setLoading] = useState(false);

  /**
   * 加载菜单列表
   */
  const fetchMenuList = async () => {
    if (menuList.length > 0) {
      // 如果已经加载过，直接返回
      return menuList;
    }

    setLoading(true);
    try {
      const res = await getMenuList();
      setMenuList(res);
      return res;
    } catch (error) {
      console.error('加载菜单列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 刷新菜单列表
   */
  const refreshMenuList = async () => {
    setLoading(true);
    try {
      const res = await getMenuList();
      setMenuList(res);
      return res;
    } catch (error) {
      console.error('刷新菜单列表失败', error);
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
    fetchMenuList,
    refreshMenuList,
    clearMenuList,
  };
}
