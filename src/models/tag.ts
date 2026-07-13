import {
  createTag,
  deleteTag,
  editTag,
  getTagList,
  transferTag,
  updateTagStatus,
} from '@/services/tag';
import type {
  CreateTagParams,
  EditTagParams,
  TagItem,
  TransferTagParams,
} from '@/types';
import { message } from 'antd';
import { useState } from 'react';

const COLOR_OPTIONS = [
  { label: '橙色', value: '#ff7a45' },
  { label: '蓝色', value: '#1677ff' },
  { label: '绿色', value: '#52c41a' },
  { label: '紫色', value: '#9254de' },
  { label: '红色', value: '#ff4d4f' },
  { label: '灰色', value: '#8c8c8c' },
];

const useTagModel = () => {
  const [tagList, setTagList] = useState<TagItem[]>([]);
  const [total, setTotal] = useState(0);
  const [listLoading, setListLoading] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedTag, setSelectedTag] = useState<TagItem | null>(null);

  /** 获取标签列表 */
  const fetchTagList = async (params: {
    current?: number;
    pageSize?: number;
    tag_name?: string;
    status?: number;
  }) => {
    setListLoading(true);
    try {
      const res = await getTagList({
        page: params.current || 1,
        size: params.pageSize || 10,
        tag_name: params.tag_name,
        status: params.status,
      });
      const list = (res.list || []).filter(Boolean) as TagItem[];
      setTagList(list);
      setTotal(list.length);
      return { data: list, total: list.length };
    } catch {
      // 403 等错误已在 request.ts 中提示，这里静默处理
      return { data: [], total: 0 };
    } finally {
      setListLoading(false);
    }
  };

  /** 创建标签 */
  const addTag = async (data: CreateTagParams) => {
    await createTag(data);
    await fetchTagList({ current: 1, pageSize: 100 });
    message.success('创建成功');
  };

  /** 编辑标签 */
  const modifyTag = async (code: string, data: EditTagParams) => {
    await editTag(code, data);
    setTagList((prev) =>
      prev.map((tag) => {
        if (tag.code !== code) return tag;
        const updated = { ...tag };
        if (data.tag_name !== null && data.tag_name !== undefined)
          updated.tag_name = data.tag_name;
        if (data.status !== null && data.status !== undefined)
          updated.status = data.status;
        if (data.perms !== null && data.perms !== undefined)
          updated.perms = data.perms;
        return updated;
      }),
    );
    message.success('更新成功');
  };

  /** 更新标签状态 */
  const changeTagStatus = async (code: string, status: number) => {
    await updateTagStatus(code, { status });
    setTagList((prev) =>
      prev.map((tag) => (tag.code === code ? { ...tag, status } : tag)),
    );
    message.success('状态更新成功');
  };

  /** 删除标签 */
  const removeTag = async (code: string) => {
    await deleteTag(code);
    setTagList((prev) => prev.filter((tag) => tag.code !== code));
    setTotal((prev) => Math.max(0, prev - 1));
    message.success('删除成功');
  };

  /** 一键转移标签 */
  const migrateTag = async (params: TransferTagParams) => {
    const res = await transferTag(params);
    message.success(`成功迁移 ${res.user_count} 名用户`);
    return res;
  };

  /** 打开新建弹窗 */
  const openAddModal = () => {
    setSelectedTag(null);
    setEditModalVisible(true);
  };

  /** 打开编辑弹窗 */
  const openEditModal = (tag: TagItem) => {
    setSelectedTag(tag);
    setEditModalVisible(true);
  };

  /** 关闭弹窗 */
  const closeModal = () => {
    setEditModalVisible(false);
    setSelectedTag(null);
  };

  return {
    tagList,
    total,
    listLoading,
    editModalVisible,
    selectedTag,
    fetchTagList,
    addTag,
    modifyTag,
    changeTagStatus,
    removeTag,
    migrateTag,
    openAddModal,
    openEditModal,
    closeModal,
    colorOptions: COLOR_OPTIONS,
  };
};

export default useTagModel;
