/**
 * 角色管理相关类型
 */

export interface RoleInfo {
  id: number;
  code: string;
  name: string;
  permissionKey: string;
  sort: number;
  status: number;
  createTime: string;
  remark?: string;
}

export interface RoleListParams {
  current?: number;
  pageSize?: number;
  name?: string;
  permissionKey?: string;
  status?: number;
  createTimeStart?: string;
  createTimeEnd?: string;
}
