import type { AuthMenuItem } from '@/types/login';
import {
  AudioOutlined,
  BuildOutlined,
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
  BuildOutlined,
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
  menus: AuthMenuItem[],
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
