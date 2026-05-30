/**
 * 操作日志 request_data 字段映射
 * 按资源类型分组，将英文字段名映射为中文
 */

export const LOG_FIELD_LABEL_MAP: Record<string, Record<string, string>> = {
  用户: {
    max_login_count: '最大登录设备数',
    tag_id: '标签',
    nick_name: '昵称',
    user_id: '用户ID',
    status: '状态',
  },
  标签: {
    code: '标识',
    color: '颜色',
    tag_name: '标签名',
    status: '状态',
    perms: '关联技能',
  },
  管理员: {
    account: '账号',
    username: '用户名',
    email: '邮箱',
    role_id: '角色',
    status: '状态',
    password: '密码',
  },
  个人中心: {
    ids: '消息ID',
  },
  认证: {},
};

/**
 * 格式化 request_data 为可读文字
 */
export const formatRequestData = (
  data: string | undefined,
  resourceType: string,
): string => {
  if (!data) return '';
  try {
    const obj = JSON.parse(data);
    const map = LOG_FIELD_LABEL_MAP[resourceType] || {};
    return Object.entries(obj)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => {
        const label = map[k] || k;
        const display = k === 'password' ? '***' : String(v);
        return `${label}: ${display}`;
      })
      .join('，');
  } catch {
    return data;
  }
};
