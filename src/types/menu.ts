/**
 * 菜单管理相关类型
 */

/**
 * 菜单项
 * menu_type: 1=目录, 2=菜单
 */
export interface MenuInfo {
  id: number;
  parent_id: number;
  name: string;
  menu_type: 1 | 2;
  route_path: string;
  component: string;
  icon: string;
  sort: number;
  status: number;
  hide_in_menu: 0 | 1;
  created_at: string;
  children?: MenuInfo[];
}

export interface MenuListParams {
  name?: string;
  status?: number;
}

/**
 * 菜单树响应
 */
export interface MenuTreeResponse {
  list: MenuInfo[];
  total: number;
  page: number;
  page_size: number;
}

/**
 * 创建菜单参数
 */
export interface CreateMenuParams {
  parent_id: number;
  name: string;
  menu_type: 1 | 2;
  route_path: string;
  component: string;
  icon: string;
  sort: number;
  status: number;
}

/**
 * 更新菜单参数
 */
export interface UpdateMenuParams {
  parent_id?: number;
  name?: string;
  menu_type?: 1 | 2;
  route_path?: string;
  component?: string;
  icon?: string;
  sort?: number;
  status?: number;
}

/**
 * 更新排序参数
 */
export interface UpdateMenuSortParams {
  id: number;
  sort: number;
}
