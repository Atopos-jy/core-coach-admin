/**
 * 菜单全局状态管理
 */

import { getMenuTree } from '@/services/menu';
import type { MenuInfo } from '@/types';
import type { DataNode } from 'antd/es/tree';
import { useMemo, useState } from 'react';

export default function useMenuModel() {
  const [menuList, setMenuList] = useState<MenuInfo[]>([]);
  const [loading, setLoading] = useState(false);

  /**
   * 将菜单树转换为 antd Tree 组件数据
   */
  const menuTreeData = useMemo((): DataNode[] => {
    const convertTree = (menus: MenuInfo[]): DataNode[] => {
      return menus
        .filter((menu) => menu.status === 1 && menu.hide_in_menu === 0)
        .sort((a, b) => a.sort - b.sort)
        .map((menu) => ({
          title: menu.name,
          key: menu.id,
          children: menu.children ? convertTree(menu.children) : [],
        }));
    };
    return convertTree(menuList);
  }, [menuList]);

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
    menuTreeData,
    loading,
    fetchMenuTree,
    refreshMenuTree,
    clearMenuList,
  };
}
