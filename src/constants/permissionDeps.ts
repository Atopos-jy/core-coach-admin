/**
 * 权限依赖配置
 * 当分配操作权限时，自动补充依赖的列表权限
 */

/** 权限依赖关系映射 */
const permissionDepsMap: Record<string, string[]> = {
  // 用户管理
  'admin:user:detail': ['admin:user:list'],
  'admin:user:update': ['admin:user:list'],
  'admin:user:delete': ['admin:user:list'],
  'admin:user:status': ['admin:user:list'],

  // 会员等级管理
  'admin:tag:update': ['admin:tag:list'],
  'admin:tag:delete': ['admin:tag:list'],
  'admin:tag:status': ['admin:tag:list'],
  'admin:tag:transfer': ['admin:tag:list'],

  // 小程序技能管理
  'admin:flow:detail': ['admin:flow:list'],
  'admin:flow:update': ['admin:flow:list'],
  'admin:flow:delete': ['admin:flow:list'],
  'admin:flow:status': ['admin:flow:list'],

  // 动作库管理
  'admin:action:update': ['admin:action:list'],
  'admin:action:delete': ['admin:action:list'],

  // 管理员收藏
  'admin:game-favorite:detail': ['admin:game-favorite:list'],
  'admin:game-favorite:delete': ['admin:game-favorite:list'],
  'admin:game-favorite:batch-delete': ['admin:game-favorite:list'],
  'admin:game-favorite:export': ['admin:game-favorite:list'],

  // 游戏列表
  'admin:game:detail': ['admin:game:list'],
  'admin:game:update': ['admin:game:list'],
  'admin:game:delete': ['admin:game:list'],
  'admin:game:status': ['admin:game:list'],
  'admin:game:export': ['admin:game:list'],

  // 游戏类型
  'admin:game-property:update': ['admin:game-property:list'],
  'admin:game-property:delete': ['admin:game-property:list'],

  // 音乐管理
  'admin:music:update': ['admin:music:list'],
  'admin:music:delete': ['admin:music:list'],

  // 操作日志
  'admin:log:export': ['admin:log:list'],

  // 管理员管理
  'admin:admin:update': ['admin:admin:list'],
  'admin:admin:delete': ['admin:admin:list'],

  // 角色管理
  'admin:role:update': ['admin:role:list'],
  'admin:role:delete': ['admin:role:list'],
  'admin:role:assign': ['admin:role:list'],

  // 菜单管理
  'admin:menu:update': ['admin:menu:list'],
  'admin:menu:delete': ['admin:menu:list'],

  // API 权限管理
  'admin:permission:update': ['admin:permission:list'],
  'admin:permission:delete': ['admin:permission:list'],
};

/**
 * 补充权限依赖（基于 permission_key）
 * @param permissionKeys 已选择的权限 key 列表
 * @returns 补充依赖后的权限 key 列表
 */
export function fillPermissionDeps(permissionKeys: string[]): string[] {
  const result = new Set(permissionKeys);

  for (const perm of permissionKeys) {
    const deps = permissionDepsMap[perm];
    if (deps) {
      deps.forEach((dep) => result.add(dep));
    }
  }

  return Array.from(result);
}

/**
 * 补充权限依赖（基于 permission ID）
 * @param permissionIds 已选择的权限 ID 列表
 * @param permissionList 全部权限列表（包含 id 和 permission_key）
 * @returns 补充依赖后的权限 ID 列表
 */
export function fillPermissionDepsByIds(
  permissionIds: number[],
  permissionList: { id: number; permission_key: string }[],
): number[] {
  // ID -> key 映射
  const idToKeyMap = new Map<number, string>();
  // key -> ID 映射
  const keyToIdMap = new Map<string, number>();

  permissionList.forEach((perm) => {
    idToKeyMap.set(perm.id, perm.permission_key);
    keyToIdMap.set(perm.permission_key, perm.id);
  });

  // 将已选 ID 转为 key
  const selectedKeys = permissionIds
    .map((id) => idToKeyMap.get(id))
    .filter(Boolean) as string[];

  // 补充依赖
  const filledKeys = fillPermissionDeps(selectedKeys);

  // 转回 ID
  return filledKeys
    .map((key) => keyToIdMap.get(key))
    .filter(Boolean) as number[];
}
