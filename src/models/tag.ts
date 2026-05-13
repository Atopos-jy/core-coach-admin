/**
 * 标签管理全局状态
 *
 * 职责：
 * - 标签列表的增删改查
 * - 颜色选项、功能权限选项（静态配置）
 * - 弹窗开关与当前编辑的 tagId
 *
 * 不在此处管理：
 * - 弹窗内部表单字段（由 Form 自己管理）
 */

import {
  createTag,
  deleteTag,
  getTagDetail,
  getTagList,
  updateTag,
} from '@/services/tag';
import type { TagInfo } from '@/types';
import { message } from 'antd';
import { useState } from 'react';

/** 颜色选项（全局共享，EditModal 和列表都可用） */
export const COLOR_OPTIONS = [
  { label: '橙色', value: '#ff7a45' },
  { label: '蓝色', value: '#1677ff' },
  { label: '绿色', value: '#52c41a' },
  { label: '紫色', value: '#9254de' },
  { label: '红色', value: '#ff4d4f' },
  { label: '灰色', value: '#8c8c8c' },
];

/** 小程序功能权限选项（全局共享） */
export const FEATURE_OPTIONS = [
  { label: '查看动作库', value: '查看动作库' },
  { label: '查看教案', value: '查看教案' },
  { label: '教案导', value: '教案导' },
  { label: '会员中心', value: '会员中心' },
  { label: '个人中心', value: '个人中心' },
  { label: '查看游戏', value: '查看游戏' },
  { label: '视频学习', value: '视频学习' },
  { label: '课程预约', value: '课程预约' },
  { label: '校案导', value: '校案导' },
];

const useTagModel = () => {
  // ── 列表状态 ──────────────────────────────────────────────
  const [tagList, setTagList] = useState<TagInfo[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);

  // ── 弹窗状态 ──────────────────────────────────────────────
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedTagId, setSelectedTagId] = useState<number | null>(null);

  // ── 列表操作 ──────────────────────────────────────────────

  /** 获取标签列表 */
  const fetchTagList = async (params: {
    current?: number;
    pageSize?: number;
    name?: string;
    status?: number;
  }) => {
    setListLoading(true);
    try {
      const res = await getTagList(params);
      setTagList(res.list || []);
      setTotal(res.total || 0);
      return { data: res.list || [], total: res.total || 0 };
    } catch {
      message.error('获取标签列表失败');
      return { data: [], total: 0 };
    } finally {
      setListLoading(false);
    }
  };

  /** 获取标签详情（供 EditModal 回填表单） */
  const fetchTagDetail = async (id: number) => {
    return getTagDetail(id);
  };

  /** 新增标签 */
  const addTag = async (
    data: Omit<TagInfo, 'id' | 'createdAt' | 'updatedAt'>,
  ) => {
    await createTag(data);
    message.success('创建成功');
  };

  /** 更新标签 */
  const editTag = async (data: Partial<TagInfo> & { id: number }) => {
    await updateTag(data);
    message.success('更新成功');
  };

  /** 删除标签 */
  const removeTag = async (id: number) => {
    await deleteTag(id);
    message.success('删除成功');
  };

  // ── 弹窗操作 ──────────────────────────────────────────────

  /** 打开新建弹窗 */
  const openAddModal = () => {
    setSelectedTagId(null);
    setEditModalVisible(true);
  };

  /** 打开编辑弹窗 */
  const openEditModal = (tagId: number) => {
    setSelectedTagId(tagId);
    setEditModalVisible(true);
  };

  /** 关闭弹窗 */
  const closeModal = () => {
    setEditModalVisible(false);
    setSelectedTagId(null);
  };

  /** 获取默认标签 */
  const getDefaultTag = () => {
    return tagList.find((tag) => tag.isDefault && tag.status === 1);
  };

  return {
    // 列表数据
    tagList,
    total,
    listLoading,
    // 弹窗状态
    editModalVisible,
    selectedTagId,
    // 列表操作
    fetchTagList,
    fetchTagDetail,
    addTag,
    editTag,
    removeTag,
    // 弹窗操作
    openAddModal,
    openEditModal,
    closeModal,
    // 辅助方法
    getDefaultTag,
    // 静态配置
    colorOptions: COLOR_OPTIONS,
    featureOptions: FEATURE_OPTIONS,
  };
};

export default useTagModel;
