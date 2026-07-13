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
   * 检查用户是否可以访问指定菜单/路由
   * @param route Umi 传入的 IRoute 对象（access 守卫调用时传的是 route，不是 path 字符串）
   * @returns 是否有访问权限
   *
   * 匹配规则：
   *   1. 精确匹配：route.path 或 name 在菜单树中
   *   2. 动态路由匹配：去掉 :param 段后比对（'/user/detail/:id' → '/user/detail'）
   *   3. 后代匹配：菜单中存在以该路径为前缀的子项（用于父级 redirect，如 '/game' → '/game/list'）
   */
  const hasAccessMenu = (route: { path?: string; name?: string }): boolean => {
    const routePath = route?.path || '';
    if (!routePath) return true;

    // 收集菜单树中所有 route_path 和 name
    const allPaths: string[] = [];
    const allNames: string[] = [];
    const collect = (menuList: AuthMenuItem[]) => {
      menuList.forEach((menu) => {
        if (menu.route_path) allPaths.push(menu.route_path);
        if (menu.name) allNames.push(menu.name);
        if (menu.children?.length) collect(menu.children);
      });
    };
    collect(menus);

    // 1. 精确匹配
    if (allPaths.includes(routePath) || allNames.includes(route.name || '')) {
      return true;
    }

    // 2. 动态路由匹配：去掉 :param 段后比对
    //    '/user/detail/:id' → '/user/detail'
    const stripped = routePath.replace(/\/:[^/]+/g, '');
    if (stripped !== routePath && allPaths.includes(stripped)) {
      return true;
    }

    // 3. 后代匹配：菜单中存在以该路径为前缀的子项
    //    '/game' → 菜单有 '/game/list'
    if (allPaths.some((p) => p.startsWith(routePath + '/'))) {
      return true;
    }

    return false;
  };

  return {
    permissionSet,
    hasPermission,
    hasAccessMenu,
  };
};
