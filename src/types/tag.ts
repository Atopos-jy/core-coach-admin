/** 标签查询参数 */
export interface TagParams {
  page: number;
  size: number;
  status?: number | null;
  tag_name?: null | string;
}

/** 标签列表响应 */
export interface TagResponse {
  list: Array<null | TagItem> | null;
}

/** 标签信息 */
export interface TagItem {
  code: string;
  color: string;
  created_at: string;
  id: number;
  linked_user: number;
  perms: Array<null | string> | null;
  status: number;
  tag_name: string;
}

/** 创建标签参数 */
export interface CreateTagParams {
  code: string;
  color: string;
  perms?: string[] | null;
  status: number;
  tag_name: string;
}

/** 创建标签响应 */
export interface CreateTagResponse {
  code: string;
}

/** 转移标签参数 */
export interface TransferTagParams {
  code: string;
  target_code: string;
}

/** 转移标签响应 */
export interface TransferTagResponse {
  user_count: number;
}

/** 编辑标签参数 */
export interface EditTagParams {
  code?: null | string;
  color?: string;
  perms?: string[] | null;
  status?: number | null;
  tag_name?: null | string;
}

/** 编辑标签响应 */
export interface EditTagResponse {
  code: string;
}

/** 更新标签响应 */
export interface UpdateTagResponse {
  code: string;
  status: number;
}
