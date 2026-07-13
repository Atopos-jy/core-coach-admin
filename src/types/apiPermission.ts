/** API权限项 */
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

/** API权限列表查询参数 */
export interface ApiPermissionListParams {
  page?: number;
  page_size?: number;
  keyword?: string;
  category?: number;
}

/** API权限列表响应 */
export interface ApiPermissionListResponse {
  list: ApiPermissionItem[];
  total: number;
  page: number;
  page_size: number;
}

/** 创建API权限参数 */
export interface CreateApiPermissionParams {
  permission_name: string;
  permission_key: string;
  category: number;
  http_function: string;
  http_path: string;
  sort: number;
  status: number;
}

/** 更新API权限参数 */
export interface UpdateApiPermissionParams {
  permission_name?: string;
  permission_key?: string;
  category?: number;
  http_function?: string;
  http_path?: string;
  sort?: number;
  status?: number;
}

/** API权限授权项 */
export interface ApiPermissionAuthItem {
  id: number;
  permission_name: string;
  permission_key: string;
}

/** 权限分类信息 */
export interface PermissionCategoryInfo {
  id: number;
  name: string;
  children?: PermissionCategoryInfo[];
}
