import type { ProColumns } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';

/**
 * 列权限过滤 hook
 * @param permissionMap 列 dataIndex 或 valueType → 权限 key（字符串或数组）
 *   - 字符串：需要拥有该权限
 *   - 数组：拥有数组中任意一个权限即可
 * @returns filterColumns 函数，传入所有列定义，返回有权限的列
 *
 * @example
 * const filterColumns = useColumnPermission({
 *   status: 'admin:user:permission_status:read',
 *   tag_id: 'admin:user:member_tag:read',
 *   option: ['admin:user:detail', 'admin:user:update', 'admin:user:delete'],
 * });
 * const columns = filterColumns(allColumns);
 */
export function useColumnPermission(
  permissionMap: Record<string, string | string[]>,
) {
  const access = useAccess();

  const filterColumns = <T>(columns: ProColumns<T>[]): ProColumns<T>[] => {
    return columns.filter((col) => {
      // 优先匹配 dataIndex，其次匹配 valueType
      const key = (col.dataIndex || col.valueType) as string;
      const permission = permissionMap[key];
      if (!permission) return true;
      if (Array.isArray(permission)) {
        return permission.some((p) => access.hasPermission(p));
      }
      return access.hasPermission(permission);
    });
  };

  return { filterColumns };
}
