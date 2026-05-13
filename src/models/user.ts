/**
 * 文件名: src/models/user.ts
 * 功能: 用户管理全局状态
 * 所属模块: 用户管理
 * 核心作用: 管理用户列表、用户状态、用户权限状态的全局状态
 *
 * 职责：
 * - 管理用户列表数据
 * - 管理用户权限状态（status）的更新
 * - 提供用户CRUD操作
 * - 同步用户状态变更到全局
 */

import {
  batchUpdateCoachStatus,
  deleteUser,
  getCoachList,
  updateCoachInfo,
  updateUserStatus,
} from '@/services/user';
import type { CoachListParams, UserInfo } from '@/types';
import { message } from 'antd';
import { useState } from 'react';

const useUserModel = () => {
  // ── 列表状态 ──────────────────────────────────────────────
  const [userList, setUserList] = useState<UserInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);

  // ── 列表操作 ──────────────────────────────────────────────

  /**
   * 获取用户列表
   * @param {CoachListParams} params - 查询参数（分页、搜索、筛选）
   * @returns {Promise<{data: UserInfo[], total: number}>} 用户列表和总数
   */
  const fetchUserList = async (params: CoachListParams) => {
    setListLoading(true);
    try {
      const res = await getCoachList(params);
      setUserList(res.list || []);
      setTotal(res.total || 0);
      return { data: res.list || [], total: res.total || 0 };
    } catch (error) {
      message.error('获取用户列表失败');
      return { data: [], total: 0 };
    } finally {
      setListLoading(false);
    }
  };

  /**
   * 更新用户权限状态
   *
   * 权限状态含义：
   * - 启用（1）：用户可正常使用当前绑定标签的所有功能
   * - 禁用（0）：用户仍可登录，但无法使用任何标签功能（冻结所有能力）
   *
   * @param {number} userId - 用户ID
   * @param {0|1} status - 新的权限状态
   * @returns {Promise<void>}
   */
  const updateUserPermissionStatus = async (userId: number, status: 0 | 1) => {
    try {
      await updateUserStatus(userId, status);

      // 更新本地列表中的用户状态
      setUserList((prevList) =>
        prevList.map((user) =>
          user.id === userId ? { ...user, status } : user,
        ),
      );

      message.success(
        status === 1
          ? '用户权限已启用'
          : '用户权限已禁用，用户仍可登录但无法使用标签功能',
      );
    } catch (error) {
      message.error('权限状态更新失败');
      throw error;
    }
  };

  /**
   * 批量更新用户权限状态
   *
   * @param {number[]} userIds - 用户ID列表
   * @param {0|1} status - 新的权限状态
   * @returns {Promise<void>}
   */
  const batchUpdateUserPermissionStatus = async (
    userIds: number[],
    status: 0 | 1,
  ) => {
    try {
      await batchUpdateCoachStatus({ ids: userIds, status });

      // 更新本地列表中的用户状态
      setUserList((prevList) =>
        prevList.map((user) =>
          userIds.includes(user.id) ? { ...user, status } : user,
        ),
      );

      message.success('批量修改成功');
    } catch (error) {
      message.error('批量修改失败');
      throw error;
    }
  };

  /**
   * 更新用户信息
   *
   * @param {Partial<UserInfo>} data - 要更新的用户信息
   * @returns {Promise<void>}
   */
  const updateUser = async (data: Partial<UserInfo> & { id: number }) => {
    try {
      await updateCoachInfo(data);

      // 更新本地列表中的用户信息
      setUserList((prevList) =>
        prevList.map((user) =>
          user.id === data.id ? { ...user, ...data } : user,
        ),
      );

      message.success('用户信息更新成功');
    } catch (error) {
      message.error('用户信息更新失败');
      throw error;
    }
  };

  /**
   * 删除用户
   *
   * @param {number} userId - 用户ID
   * @returns {Promise<void>}
   */
  const removeUser = async (userId: number) => {
    try {
      await deleteUser(userId);

      // 从本地列表中删除用户
      setUserList((prevList) => prevList.filter((user) => user.id !== userId));
      setTotal((prev) => prev - 1);

      message.success('用户删除成功');
    } catch (error) {
      message.error('用户删除失败');
      throw error;
    }
  };

  /**
   * 获取单个用户信息
   *
   * @param {number} userId - 用户ID
   * @returns {UserInfo|undefined} 用户信息
   */
  const getUserById = (userId: number): UserInfo | undefined => {
    return userList.find((user) => user.id === userId);
  };

  return {
    // 列表数据
    userList,
    total,
    listLoading,
    // 列表操作
    fetchUserList,
    updateUserPermissionStatus,
    batchUpdateUserPermissionStatus,
    updateUser,
    removeUser,
    getUserById,
  };
};

export default useUserModel;
