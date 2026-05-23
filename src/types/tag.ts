export interface TagParams {
  page: number;
  size: number;
  status?: number | null;
  tag_name?: null | string;
}

export interface TagResponse {
  list: Array<null | TagItem> | null;
}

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

// 新建会员等级
export interface CreateTagParams {
  code: string;
  color: string;
  perms: string[] | null;
  status: number;
  tag_name: string;
}
export interface CreateTagResponse {
  code: string;
}
// 一键转移
export interface TransferTagParams {
  code: string;
  target_code: string;
}
export interface TransferTagResponse {
  user_count: number;
}

// 编辑会员等级
export interface EditTagParams {
  code: null | string;
  perms: string[] | null;
  status: number | null;
  tag_name: null | string;
}

export interface EditTagResponse {
  code: string;
}

// 更新会员等级
export interface UpdateTagResponse {
  code: string;
  status: number;
}
