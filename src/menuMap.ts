/**
 * 菜单映射表
 * 将后端返回的 icon 标识映射到 Ant Design 图标组件
 */

import {
  AudioOutlined,
  DashboardOutlined,
  FileTextOutlined,
  HistoryOutlined,
  PlayCircleOutlined,
  SettingOutlined,
  TagsOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  UserOutlined,
} from '@ant-design/icons';
import React from 'react';

// 图标映射表
export const iconMap: Record<string, React.ComponentType<any>> = {
  DashboardOutlined,
  TeamOutlined,
  TagsOutlined,
  ThunderboltOutlined,
  PlayCircleOutlined,
  FileTextOutlined,
  AudioOutlined,
  HistoryOutlined,
  SettingOutlined,
  UserOutlined,
};

/**
 * 获取图标组件（返回 JSX）
 */
export const getIconComponent = (
  iconName?: string | null,
): React.ReactNode | undefined => {
  if (!iconName) return undefined;
  const IconComp = iconMap[iconName];
  if (!IconComp) return undefined;
  return React.createElement(IconComp);
};

/**
 * 后端菜单项接口
 */
export interface BackendMenuItem {
  id: number;
  parent_id: number;
  name: string;
  menu_type: 1 | 2;
  route_path: string;
  component: string | null;
  icon: string | null;
  sort: number;
  status: number;
  hide_in_menu: 0 | 1;
  created_at: string;
  children?: BackendMenuItem[];
}

/**
 * ProLayout 菜单项格式
 */
export interface ProLayoutMenuItem {
  path: string;
  name: string;
  icon?: React.ReactNode;
  children?: ProLayoutMenuItem[];
  hideInMenu?: boolean;
}

/**
 * 将后端菜单树转换为 ProLayout 格式
 */
export const formatMenusForProLayout = (
  menus: BackendMenuItem[],
): ProLayoutMenuItem[] => {
  if (!menus || !Array.isArray(menus)) return [];

  return menus
    .filter((menu) => menu.status === 1 && menu.hide_in_menu === 0)
    .sort((a, b) => a.sort - b.sort)
    .map((menu) => {
      const item: ProLayoutMenuItem = {
        path: menu.route_path,
        name: menu.name,
        icon: getIconComponent(menu.icon),
      };

      if (menu.children && menu.children.length > 0) {
        item.children = formatMenusForProLayout(menu.children);
      }

      return item;
    });
};
