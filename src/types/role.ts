/**
 * 角色管理相关类型
 */

export interface RoleInfo {
  id: number;
  name: string; // 角色名称
  code: string; // 角色标识
  status: number; // 角色状态 0-禁用 1-启用
  permissions: string[]; // 角色拥有的权限列表
  createTime: string; // 创建时间
  remark?: string; // 角色备注描述
}

export interface RoleListParams {
  current?: number;
  pageSize?: number;
  name?: string;
  code?: string;
  status?: number;
}

/**
 * 角色权限配置
 */
export interface RolePermissionConfig {
  menu_ids: number[]; // 菜单权限 ID 列表
  permission_ids: number[]; // API 权限 ID 列表
}

/**
 * 角色权限响应
 */
export interface RolePermissionResponse {
  menu_ids: number[];
  permission_ids: number[];
}
