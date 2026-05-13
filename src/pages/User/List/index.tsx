/**
 * 文件名: src/pages/User/List/index.tsx
 * 功能: 用户管理列表页面
 * 所属模块: 用户管理
 * 核心作用: 展示用户列表、管理用户权限状态、批量操作、导出数据
 */

import { exportCoachList } from '@/services/user';
import type { CoachListParams, UserInfo } from '@/types';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useModel, useNavigate } from '@umijs/max';
import { Avatar, Button, Modal, Switch, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';
import EditModal from '../components/EditModal';

const CoachList: React.FC = () => {
  const navigate = useNavigate();
  const { tagList, fetchTagList } = useModel('tag');
  const {
    userList,
    fetchUserList,
    updateUserPermissionStatus,
    batchUpdateUserPermissionStatus,
    removeUser,
  } = useModel('user');
  const actionRef = useRef<ActionType>();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editUserId, setEditUserId] = useState<number | null>(null);
  const [batchModalVisible, setBatchModalVisible] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [batchStatus, setBatchStatus] = useState<number | null>(null);

  // 初始化时加载标签列表
  useEffect(() => {
    fetchTagList({ current: 1, pageSize: 100 });
  }, []);

  const handleEdit = (record: UserInfo) => {
    setEditUserId(record.id);
    setEditModalVisible(true);
  };

  const handleEditSuccess = () => {
    setEditModalVisible(false);
    setEditUserId(null);
    actionRef.current?.reload();
  };

  const handleEditCancel = () => {
    setEditModalVisible(false);
    setEditUserId(null);
  };

  const handleDelete = (record: UserInfo) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户"${record.nickname}"吗？此操作不可恢复。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        await removeUser(record.id);
        actionRef.current?.reload();
      },
    });
  };

  /**
   * 处理用户权限状态切换
   *
   * 权限状态含义：
   * - 启用（1）：用户可正常使用当前绑定标签的所有功能
   * - 禁用（0）：用户仍可登录，但无法使用任何标签功能（冻结所有能力）
   */
  const handleStatusChange = async (record: UserInfo, newStatus: number) => {
    // 如果要禁用用户权限，显示确认对话框
    if (newStatus === 0) {
      Modal.confirm({
        title: '确认禁用用户权限',
        content: `禁用用户"${record.nickname}"的权限后，用户仍可登录系统，但无法使用该标签下的小程序功能。确定要继续吗？`,
        okText: '确定禁用',
        cancelText: '取消',
        okButtonProps: { danger: true },
        onOk: async () => {
          try {
            await updateUserPermissionStatus(record.id, newStatus as 0 | 1);
            actionRef.current?.reload();
          } catch (error) {
            // 错误已在 model 中处理
          }
        },
      });
      return;
    }

    // 如果要启用用户权限，需要检查关联的标签是否有效
    if (newStatus === 1) {
      // 获取用户关联的标签
      const tag = record.tagId
        ? tagList.find((t) => t.id === record.tagId)
        : null;

      // 用户有关联标签，但标签已被删除
      if (record.tagId && !tag) {
        message.error('无法启用：关联的标签已删除。请先更新用户的标签。');
        return;
      }

      // 用户有关联标签，但标签已禁用
      if (record.tagId && tag && tag.status === 0) {
        message.error(
          '无法启用：关联的标签已禁用。请先启用标签或更新用户的标签。',
        );
        return;
      }
    }

    await updateUserPermissionStatus(record.id, newStatus as 0 | 1);
    actionRef.current?.reload();
  };

  const columns: ProColumns<UserInfo>[] = [
    {
      title: '用户ID',
      dataIndex: 'id',
      width: 100,
    },
    {
      title: '头像',
      dataIndex: 'avatar',
      width: 80,
      search: false,
      render: (_, record) => <Avatar src={record.avatar} size={40} />,
    },
    {
      title: '昵称',
      dataIndex: 'nickname',
      width: 120,
    },
    {
      title: '会员标签',
      dataIndex: 'tagId',
      width: 120,
      render: (_, record) => {
        if (!record.tagId) return '-';
        const tag = tagList.find((t) => t.id === record.tagId);

        // 标签已被删除
        if (!tag) {
          return (
            <Tag color="#d9d9d9" style={{ color: '#999' }}>
              已删除
            </Tag>
          );
        }

        // 标签已禁用（显示灰色，半透明）
        if (tag.status === 0) {
          return (
            <Tag
              color={tag.color}
              style={{
                opacity: 0.5,
                filter: 'grayscale(50%)',
              }}
            >
              {tag.name}
            </Tag>
          );
        }

        // 正常标签
        return <Tag color={tag.color}>{tag.name}</Tag>;
      },
    },
    {
      title: '权限状态',
      dataIndex: 'status',
      width: 100,
      search: false,
      valueType: 'select',
      valueEnum: {
        0: { text: '禁用', status: 'Default' },
        1: { text: '启用', status: 'Success' },
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          onChange={async (checked) => {
            await handleStatusChange(record, checked ? 1 : 0);
          }}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      valueType: 'dateRange',
      search: {
        transform: (value) => ({ createdAtRange: value }),
      },
      render: (_, record) => record.createdAt || record.registerTime,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        <a
          key="view"
          onClick={() => navigate(`/user/detail/${record.id}`)}
          style={{ color: '#1677ff' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#0d47a1')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#1677ff')}
        >
          <EyeOutlined /> 查看
        </a>,
        <a
          key="edit"
          onClick={() => handleEdit(record)}
          style={{ color: '#fa8c16' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#c46210')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#fa8c16')}
        >
          <EditOutlined /> 编辑
        </a>,
        <a
          key="delete"
          onClick={() => handleDelete(record)}
          style={{ color: '#ff4d4f' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#cf1322')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#ff4d4f')}
        >
          <DeleteOutlined /> 删除
        </a>,
      ],
    },
  ];

  /**
   * 批量修改用户权限状态
   *
   * 校验规则：
   * - 批量启用时：检查所有选中用户的标签是否有效
   * - 批量禁用时：直接禁用，无需检查标签状态
   */
  const handleBatchUpdateStatus = async () => {
    if (batchStatus === null) {
      message.error('请选择要修改的状态');
      return;
    }

    // 如果要批量启用用户权限，需要检查所有选中用户的标签有效性
    if (batchStatus === 1) {
      const invalidUsers = selectedRowKeys.filter((key) => {
        const user = userList.find((u: UserInfo) => u.id === key);
        if (!user) return false;

        // 检查用户关联的标签是否有效
        const tag = user.tagId
          ? tagList.find((t) => t.id === user.tagId)
          : null;

        // 用户有关联标签，但标签已被删除或已禁用
        return user.tagId && (!tag || tag.status === 0);
      });

      if (invalidUsers.length > 0) {
        message.error(
          `${invalidUsers.length} 个用户的关联标签无效，无法启用。请先更新这些用户的标签。`,
        );
        return;
      }
    }

    await batchUpdateUserPermissionStatus(
      selectedRowKeys as number[],
      batchStatus as 0 | 1,
    );
    setBatchModalVisible(false);
    setBatchStatus(null);
    setSelectedRowKeys([]);
    actionRef.current?.reload();
  };

  const handleExport = async () => {
    try {
      const params: CoachListParams = {};
      const res = await exportCoachList(params);
      const blob = new Blob([res as any], { type: 'application/vnd.ms-excel' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `教练列表_${dayjs().format('YYYYMMDD')}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error) {
      console.error('导出失败');
    }
  };

  return (
    <PageContainer>
      <ProTable<UserInfo>
        headerTitle="教练列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="batch"
            type="primary"
            disabled={selectedRowKeys.length === 0}
            onClick={() => setBatchModalVisible(true)}
          >
            批量修改权限状态
          </Button>,
          <Button
            key="export"
            icon={<DownloadOutlined />}
            onClick={handleExport}
          >
            导出Excel
          </Button>,
        ]}
        request={async (params) => {
          const res = await fetchUserList(params as CoachListParams);
          return { data: res.data, success: true, total: res.total };
        }}
        columns={columns}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
      />

      <EditModal
        visible={editModalVisible}
        userId={editUserId}
        onCancel={handleEditCancel}
        onSuccess={handleEditSuccess}
      />

      <Modal
        title="批量修改权限状态"
        open={batchModalVisible}
        onOk={handleBatchUpdateStatus}
        onCancel={() => {
          setBatchModalVisible(false);
          setBatchStatus(null);
        }}
      >
        <p>已选择 {selectedRowKeys.length} 位教练</p>
        <div style={{ marginTop: 16 }}>
          <label style={{ display: 'block', marginBottom: 8 }}>
            选择权限状态：
          </label>
          <Switch
            checked={batchStatus === 1}
            checkedChildren="启用"
            unCheckedChildren="禁用"
            onChange={(checked) => setBatchStatus(checked ? 1 : 0)}
          />
        </div>
      </Modal>
    </PageContainer>
  );
};

export default CoachList;
