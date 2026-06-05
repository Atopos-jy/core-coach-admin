import type { AuthMenuItem } from '@/types/login';
import { getUserInfo } from '@/utils/storage';

export default () => {
  const userInfo = getUserInfo<{
    permissions?: string[];
    menus?: AuthMenuItem[];
  }>();
  const permissions = userInfo?.permissions || [];
  const menus = userInfo?.menus || [];

  const permissionSet = new Set(permissions);

  /**
   * 检查用户是否拥有指定权限
   * @param key 权限 key (e.g., 'admin:user:delete')
   * @returns 是否拥有权限
   */
  const hasPermission = (key: string): boolean => permissionSet.has(key);

  /**
   * 检查用户是否可以访问指定菜单
   * @param menuPath 菜单路径或菜单名称
   *   - 菜单路径: '/user', '/dashboard', '/settings/role'
   *   - 菜单名称: 'user', 'dashboard', 'role'
   * @returns 是否有菜单访问权限
   *
   * @example
   * access.hasAccessMenu('user')          // ✅ true
   * access.hasAccessMenu('/user')         // ✅ true
   * access.hasAccessMenu('non-existent')  // ❌ false
   */
  const hasAccessMenu = (menuPath: string): boolean => {
    // 规范化路径：移除前导 '/'
    const normalizedPath = menuPath.startsWith('/') ? menuPath.slice(1) : menuPath;

    // 递归检查菜单树
    const checkMenuTree = (menuList: AuthMenuItem[]): boolean => {
      return menuList.some((menu) => {
        // 匹配路由路径或菜单名称
        const pathMatches = menu.route_path === `/${normalizedPath}`;
        const nameMatches = menu.name === normalizedPath;

        if (pathMatches || nameMatches) {
          return true;
        }

        // 递归检查子菜单
        if (menu.children && menu.children.length > 0) {
          return checkMenuTree(menu.children);
        }

        return false;
      });
    };

    return checkMenuTree(menus);
  };

  return {
    permissionSet,
    hasPermission,
    hasAccessMenu,
  };
};
