/**
 * 菜单管理相关类型
 */

export interface MenuInfo {
  id: number;
  name: string;
  type: 'menu' | 'directory' | 'button';
  parentId?: number;
  sort: number;
  permission?: string;
  componentPath?: string;
  status: number;
  icon?: string;
  path?: string;
  createTime: string;
  children?: MenuInfo[];
}

export interface MenuListParams {
  name?: string;
  status?: number;
}
