/**
 * API 权限管理相关类型
 */

/**
 * API 权限项
 */
export interface ApiPermissionItem {
  id: number;
  permission_name: string;
  permission_key: string;
  category: number;
  http_function: string;
  http_path: string;
  sort: number;
  status: number;
  created_at: string;
}

/**
 * API 权限列表查询参数
 */
export interface ApiPermissionListParams {
  page?: number;
  page_size?: number;
  keyword?: string;
  category?: number;
}

/**
 * API 权限列表响应
 */
export interface ApiPermissionListResponse {
  list: ApiPermissionItem[];
  total: number;
  page: number;
  page_size: number;
}

/**
 * 创建 API 权限参数
 */
export interface CreateApiPermissionParams {
  permission_name: string;
  permission_key: string;
  category: number;
  http_function: string;
  http_path: string;
  sort: number;
  status: number;
}

/**
 * 更新 API 权限参数
 */
export interface UpdateApiPermissionParams {
  permission_name?: string;
  permission_key?: string;
  category?: number;
  http_function?: string;
  http_path?: string;
  sort?: number;
  status?: number;
}

/**
 * API 权限授权列表项（用于角色授权勾选）
 */
export interface ApiPermissionAuthItem {
  id: number;
  permission_name: string;
  permission_key: string;
}

/**
 * 权限分组信息
 */
export interface PermissionCategoryInfo {
  id: number;
  name: string;
  children?: PermissionCategoryInfo[];
}
