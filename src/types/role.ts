/** 角色信息 */
export interface RoleInfo {
  id: number;
  name: string;
  role_key: string;
  status: number;
  permissions: string[];
  createTime: string;
  description?: string;
}

/** 角色列表查询参数 */
export interface RoleListParams {
  current?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  status?: number;
}

/** 角色权限项 */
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

/** 角色菜单项 */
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

/** 角色详情响应 */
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
