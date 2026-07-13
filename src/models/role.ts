/**
 * 角色全局状态管理
 */
import { getRoleList } from '@/services/role';
import type { RoleInfo } from '@/types';
import { useRef, useState } from 'react';

export default function useRoleModel() {
  const [roleList, setRoleList] = useState<RoleInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const fetchedRef = useRef(false); // 防止重复请求

  /**
   * 加载角色列表
   */
  const fetchRoleList = async () => {
    // 如果已经加载过或正在加载，直接返回
    if (fetchedRef.current || roleList.length > 0) {
      return roleList;
    }

    fetchedRef.current = true;
    setLoading(true);
    try {
      const res = await getRoleList({ current: 1, pageSize: 100 });
      const list = res.list || [];
      setRoleList(list);
      return list;
    } catch (error) {
      console.error('加载角色列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 刷新角色列表
   */
  const refreshRoleList = async () => {
    setLoading(true);
    try {
      const res = await getRoleList({ current: 1, pageSize: 100 });
      const list = res.list || [];
      setRoleList(list);
      return list;
    } catch (error) {
      console.error('刷新角色列表失败', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  /**
   * 清空角色列表
   */
  const clearRoleList = () => {
    setRoleList([]);
    fetchedRef.current = false;
  };

  /**
   * 获取启用的角色列表
   */
  const getActiveRoles = () => {
    return roleList.filter((role) => role.status === 1);
  };

  return {
    roleList,
    loading,
    fetchRoleList,
    refreshRoleList,
    clearRoleList,
    getActiveRoles,
  };
}
