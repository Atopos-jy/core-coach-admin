/**
 * 文件名: src/pages/Game/Property/index.tsx
 * 功能: 游戏属性管理页面
 * 所属模块: 游戏管理
 * 核心作用: 管理游戏标签分类
 */

import {
  deleteGameProperty,
  getGamePropertyList,
  updateGamePropertyStatus,
} from '@/services/game';
import type {
  GamePropertyInfo,
  GamePropertyListParams,
} from '@/types/gameProperty';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Button, Modal, Space, Switch, message } from 'antd';
import React, { useRef } from 'react';

const GamePropertyPage: React.FC = () => {
  const actionRef = useRef<ActionType>();

  const handleAdd = () => {
    message.info('新增功能开发中');
  };

  const handleEdit = (record: GamePropertyInfo) => {
    message.info(`编辑标签：${record.name}`);
  };

  /**
   * 处理状态切换
   */
  const handleStatusChange = async (
    record: GamePropertyInfo,
    checked: boolean,
  ) => {
    try {
      await updateGamePropertyStatus(record.id, checked ? 1 : 0);
      message.success(`已${checked ? '启用' : '禁用'}标签"${record.name}"`);
      actionRef.current?.reload();
    } catch (error) {
      message.error('状态更新失败');
    }
  };

  const handleDelete = (record: GamePropertyInfo) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除标签"${record.name}"吗？删除后关联的游戏将失去该标签。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteGameProperty(record.id);
          message.success('删除成功');
          actionRef.current?.reload();
        } catch (error) {
          message.error('删除失败');
        }
      },
    });
  };

  const columns: ProColumns<GamePropertyInfo>[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '标签名称',
      dataIndex: 'name',
      width: 200,
    },
    {
      title: '标签描述',
      dataIndex: 'description',
      width: 200,
      ellipsis: true,
      search: false,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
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
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      width: 180,
      search: false,
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      valueType: 'option',
      fixed: 'right',
      render: (_, record) => (
        <Space size="middle">
          <a
            onClick={() => handleEdit(record)}
            style={{ color: '#fa8c16' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#c46210')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#fa8c16')}
          >
            <EditOutlined /> 编辑
          </a>
          <a
            onClick={() => handleDelete(record)}
            style={{ color: '#ff4d4f' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#cf1322')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#ff4d4f')}
          >
            <DeleteOutlined /> 删除
          </a>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer title="游戏属性管理" breadcrumbRender={() => null}>
      <ProTable<GamePropertyInfo>
        headerTitle="游戏形式列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            新增标签
          </Button>,
        ]}
        request={async (params) => {
          const res = await getGamePropertyList(
            params as GamePropertyListParams,
          );
          return {
            data: res.list || [],
            success: true,
            total: res.total || 0,
          };
        }}
        columns={columns}
      />
    </PageContainer>
  );
};

export default GamePropertyPage;
