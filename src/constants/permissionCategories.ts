/**
 * 权限分组映射常量
 */

/**
 * 分组 ID → 名称映射表
 */
export const PERMISSION_CATEGORY_MAP: Record<number, string> = {
  1: '数据看板',
  2: '用户管理',
  3: '会员等级管理',
  4: '小程序技能管理',
  5: '动作库管理',
  6: '游戏管理',
  7: '教案管理',
  8: '音乐管理',
  9: '操作日志',
  10: '系统设置',
  11: '动作列表',
  12: '道具管理',
  13: '游戏列表',
  14: '游戏类型',
  15: '管理员管理',
  16: '角色管理',
  17: '菜单管理',
  18: 'API 权限管理',
  19: '用户详情',
  20: '游戏详情',
  21: '个人中心',
  22: '管理员收藏',
};

/**
 * 获取分组名称
 */
export const getCategoryName = (id: number): string => {
  return PERMISSION_CATEGORY_MAP[id] || `未知分组(${id})`;
};

/**
 * 获取分组选项列表（用于 Select）
 */
export const getCategoryOptions = () => {
  return Object.entries(PERMISSION_CATEGORY_MAP).map(([id, name]) => ({
    label: name,
    value: Number(id),
  }));
};
