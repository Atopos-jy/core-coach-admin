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

  /**
   * 递归获取所有菜单节点的 key
   */
  const getAllMenuKeys = (menus: MenuInfo[]): number[] => {
    return menus.reduce((keys: number[], menu) => {
      keys.push(menu.id);
      if (menu.children) {
        keys.push(...getAllMenuKeys(menu.children));
      }
      return keys;
    }, []);
  };

  /**
   * 递归收集目标菜单及其所有子菜单的 ID
   */
  const collectMenuIds = (menus: MenuInfo[], targetId: number): number[] => {
    for (const menu of menus) {
      if (menu.id === targetId) {
        const ids = [menu.id];
        const collectChildren = (children?: MenuInfo[]) => {
          if (!children) return;
          for (const child of children) {
            ids.push(child.id);
            collectChildren(child.children);
          }
        };
        collectChildren(menu.children);
        return ids;
      }
      if (menu.children) {
        const found = collectMenuIds(menu.children, targetId);
        if (found.length > 0) return found;
      }
    }
    return [];
  };

  /**
   * 按关键词过滤树节点，保留匹配的节点及其父链路
   */
  const filterTreeData = (nodes: DataNode[], keyword: string): DataNode[] => {
    const lowerKeyword = keyword.toLowerCase();
    const filter = (items: DataNode[]): DataNode[] => {
      return items
        .map((node) => {
          const title = node.title as string;
          const children = (node.children as DataNode[]) || [];
          const filteredChildren = filter(children);
          const selfMatch = title.toLowerCase().includes(lowerKeyword);
          if (selfMatch || filteredChildren.length > 0) {
            return {
              ...node,
              children: selfMatch ? children : filteredChildren,
            };
          }
          return null;
        })
        .filter(Boolean) as DataNode[];
    };
    return filter(nodes);
  };

  return {
    menuList,
    menuTreeData,
    loading,
    fetchMenuTree,
    refreshMenuTree,
    clearMenuList,
    getAllMenuKeys,
    collectMenuIds,
    filterTreeData,
  };
}
