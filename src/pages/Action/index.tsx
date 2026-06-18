import { useColumnPermission } from '@/hooks';
import type { ActionInfo } from '@/models/action';
import { updateActionStatus } from '@/services/action';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, Image, Popconfirm, Space, Switch, message } from 'antd';
import React, { useRef } from 'react';
import ActionEditModal from './components/ActionEditModal';

/**
 * 动作列表页面
 *
 * - 上方卡片：筛选区域（ProTable 自带搜索）
 * - 下方卡片：动作列表表格
 * - 支持新增、编辑、删除操作
 */
const ActionListPage: React.FC = () => {
  const access = useAccess();
  const actionModel = useModel('action');
  const actionRef = useRef<ActionType>();
  const { filterColumns } = useColumnPermission({
    status: 'admin:action:status',
    option: ['admin:action:update', 'admin:action:delete'],
  });

  if (!actionModel) {
    return <PageContainer loading />;
  }

  const {
    fetchActionList = async () => ({ data: [], total: 0 }),
    removeAction = async () => {},
    openAddModal = () => {},
    openEditModal = () => {},
  } = actionModel;

  // 表格列定义
  const allColumns: ProColumns<ActionInfo>[] = [
    {
      title: '动作ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '动作名称',
      dataIndex: 'action_name',
      width: 150,
      fieldProps: {
        placeholder: '请输入动作名称',
      },
    },
    {
      title: '动作图片',
      dataIndex: 'image_url',
      width: 120,
      search: false,
      render: (_, record) =>
        record.image_url ? (
          <Image
            src={record.image_url}
            alt={record.action_name}
            width={60}
            height={60}
            style={{ objectFit: 'cover', borderRadius: 4 }}
            fallback="https://via.placeholder.com/60x60/f0f0f0/999?text=暂无"
          />
        ) : (
          <span className="text-gray-400">暂无图片</span>
        ),
    },
    {
      title: '二维码',
      dataIndex: 'video_url',
      width: 120,
      search: false,
      render: (_, record) =>
        record.video_url ? (
          <Image
            src={record.video_url}
            alt={`${record.action_name}二维码`}
            width={60}
            height={60}
            style={{ objectFit: 'cover', borderRadius: 4 }}
            fallback="https://via.placeholder.com/60x60/f0f0f0/999?text=暂无"
          />
        ) : (
          <span className="text-gray-400">暂无二维码</span>
        ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      valueEnum: {
        0: { text: '禁用', status: 'default' },
        1: { text: '启用', status: 'success' },
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          checkedChildren="启用"
          unCheckedChildren="禁用"
          disabled={!access.hasPermission('admin:action:status')}
          onChange={async (checked) => {
            try {
              await updateActionStatus(record.id, checked ? 1 : 0);
              actionRef.current?.reload();
            } catch {
              // 错误提示已在 request 拦截器统一处理
            }
          }}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      search: false,
      valueType: 'dateTime',
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {access.hasPermission('admin:action:update') && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => openEditModal(record)}
            >
              编辑
            </Button>
          )}
          {access.hasPermission('admin:action:delete') && (
            <Popconfirm
              title="确认删除该动作？"
              onConfirm={async () => {
                try {
                  await removeAction(record.id);
                  message.success('删除成功');
                  actionRef.current?.reload();
                } catch {
                  // 错误提示已在 request 拦截器统一处理
                }
              }}
            >
              <Button type="link" danger size="small" icon={<DeleteOutlined />}>
                删除
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  // 请求函数
  const fetchList = async (params: Record<string, any>) => {
    const result = await fetchActionList({
      current: params.current,
      pageSize: params.pageSize,
      action_name: params.action_name,
      status: params.status,
    });
    return { data: result.data, success: true, total: result.total };
  };

  const columns = filterColumns(allColumns);

  return (
    <PageContainer
      header={{
        title: '动作列表',
        subTitle: '管理所有动作信息',
      }}
      breadcrumb={{}}
    >
      <ProTable<ActionInfo>
        headerTitle="动作列表"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{
          labelWidth: 'auto',
          collapsed: false,
          collapseRender: false,
        }}
        toolBarRender={() => [
          access.hasPermission('admin:action:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={openAddModal}
            >
              新增动作
            </Button>
          ),
        ]}
        request={fetchList}
        columns={columns}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total: number) => `共 ${total} 条`,
        }}
        scroll={{ x: 900 }}
      />
      <ActionEditModal onSuccess={() => actionRef.current?.reload()} />
    </PageContainer>
  );
};

export default ActionListPage;
