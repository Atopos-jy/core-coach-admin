/**
 * 文件名: src/pages/Game/Property/index.tsx
 * 功能: 游戏类型管理页面
 * 所属模块: 游戏管理
 * 核心作用: 管理游戏类型
 */

import { useColumnPermission } from '@/hooks';
import {
  deleteGameProperty,
  getGamePropertyList,
  updateGamePropertyStatus,
} from '@/services/game';
import type {
  GamePropertyInfo,
  GamePropertyListParams,
} from '@/types/gameProperty';
import { getTagColor } from '@/utils/tagColor';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, Modal, Space, Switch, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import EditModal from './components/EditModal';

const GamePropertyPage: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const { fetchGameTypes } = useModel('game');
  const [editVisible, setEditVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<GamePropertyInfo | null>(
    null,
  );

  const handleAdd = () => {
    setCurrentRecord(null);
    setEditVisible(true);
  };

  const handleEdit = (record: GamePropertyInfo) => {
    setCurrentRecord(record);
    setEditVisible(true);
  };

  const handleStatusChange = async (
    record: GamePropertyInfo,
    checked: boolean,
  ) => {
    try {
      await updateGamePropertyStatus(record.id, checked ? 1 : 0);
      message.success(`已${checked ? '启用' : '禁用'}游戏类型"${record.name}"`);
      actionRef.current?.reload();
      fetchGameTypes();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleDelete = (record: GamePropertyInfo) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除游戏类型"${record.name}"吗？删除后关联的游戏将失去该类型。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteGameProperty(record.id);
          message.success('删除成功');
          actionRef.current?.reload();
          fetchGameTypes();
        } catch (error) {
          // 拦截器统一处理错误提示
        }
      },
    });
  };

  const { filterColumns } = useColumnPermission({
    status: 'admin:game:property:status',
    option: ['admin:game:property:update', 'admin:game:property:delete'],
  });

  const allColumns: ProColumns<GamePropertyInfo>[] = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '类型名称',
      dataIndex: 'name',
      width: 150,
      render: (_, record) => (
        <Tag color={getTagColor(record.name)}>{record.name}</Tag>
      ),
    },
    {
      title: '唯一标识',
      dataIndex: 'code',
      width: 150,
      search: false,
    },
    {
      title: '描述',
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
          disabled={!access.hasPermission('admin:game:property:status')}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      search: false,
      render: (_, record) =>
        record.created_at
          ? dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss')
          : '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      valueType: 'option',
      fixed: 'right',
      render: (_, record) => (
        <Space size="middle">
          {access.hasPermission('admin:game:property:update') && (
            <a
              onClick={() => handleEdit(record)}
              style={{ color: '#fa8c16' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#c46210')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#fa8c16')}
            >
              <EditOutlined /> 编辑
            </a>
          )}
          {access.hasPermission('admin:game:property:delete') && (
            <a
              onClick={() => handleDelete(record)}
              style={{ color: '#ff4d4f' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#cf1322')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#ff4d4f')}
            >
              <DeleteOutlined /> 删除
            </a>
          )}
        </Space>
      ),
    },
  ];

  const columns = filterColumns(allColumns);

  return (
    <PageContainer title="游戏类型管理" breadcrumbRender={false}>
      <ProTable<GamePropertyInfo>
        headerTitle="游戏类型列表"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:game:property:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAdd}
            >
              新增类型
            </Button>
          ),
        ]}
        request={async (params) => {
          const queryParams: GamePropertyListParams = {
            name: params.name,
            status: params.status,
            page: params.current,
            page_size: params.pageSize,
          };
          const res = await getGamePropertyList(queryParams);
          return {
            data: res.list || [],
            success: true,
            total: res.total || 0,
          };
        }}
        columns={columns}
      />

      <EditModal
        visible={editVisible}
        currentRecord={currentRecord}
        onClose={() => setEditVisible(false)}
        onSuccess={() => {
          actionRef.current?.reload();
          fetchGameTypes();
        }}
      />
    </PageContainer>
  );
};

export default GamePropertyPage;
