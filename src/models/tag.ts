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
    } finally {
      setListLoading(false);
    }
  };

  /** 创建标签 */
  const addTag = async (data: CreateTagParams) => {
    await createTag(data);
    message.success('创建成功');
  };

  /** 编辑标签 */
  const modifyTag = async (code: string, data: EditTagParams) => {
    await editTag(code, data);
    message.success('更新成功');
  };

  /** 更新标签状态 */
  const changeTagStatus = async (code: string, status: number) => {
    await updateTagStatus(code, { status });
    message.success('状态更新成功');
  };

  /** 删除标签 */
  const removeTag = async (code: string) => {
    await deleteTag(code);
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
