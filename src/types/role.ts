/**
 * 角色管理相关类型
 */

export interface RoleInfo {
  id: number;
  name: string; // 角色名称
  role_key: string; // 角色标识
  status: number; // 角色状态 0-禁用 1-启用
  permissions: string[]; // 角色拥有的权限列表
  createTime: string; // 创建时间
  description?: string; // 角色备注描述
}

export interface RoleListParams {
  current?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  status?: number;
}

/**
 * 角色详情中的权限项
 */
export interface RolePermissionItem {
  id: number;
  permission_name: string;
  permission_key: string;
  sort: number;
  status: number;
  is_menu: boolean;
  checked: boolean;
  http_function?: string;
  http_path?: string;
  children?: RolePermissionItem[];
}

/**
 * 角色详情中的菜单项
 */
export interface RoleMenuItem {
  id: number;
  name: string;
  parent_id: number;
  menu_type: number;
  route_path: string;
  icon: string;
  sort: number;
  status: number;
  checked: boolean;
  children?: RoleMenuItem[];
}

/**
 * 角色详情响应
 */
export interface RoleDetailResponse {
  id: number;
  name: string;
  role_key: string;
  description: string;
  status: number;
  created_at: string;
  updated_at: string;
  menus: RoleMenuItem[];
  permissions: RolePermissionItem[];
}
