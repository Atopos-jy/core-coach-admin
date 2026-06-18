import { useColumnPermission } from '@/hooks';
import type { FlowInfo } from '@/types/flow';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  VerticalAlignTopOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, Popconfirm, Space, Switch, Tabs, Tag } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import CreationAddModal from './components/CreationAddModal';
import QnAEditModal from './components/QnAEditModal';

const PINNED_DESCRIPTION = '基础问答';

const SkillPage: React.FC = () => {
  const access = useAccess();
  const { fetchFlowList, removeFlow, toggleFlowStatus } =
    useModel('skill') ?? {};

  const qnaActionRef = useRef<ActionType>();
  const creationActionRef = useRef<ActionType>();
  const [editOpen, setEditOpen] = useState(false);
  const [editFlowId, setEditFlowId] = useState<number | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [creationEditFlowId, setCreationEditFlowId] = useState<number | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState('qna');

  const { filterColumns } = useColumnPermission({
    status: 'admin:flow:status',
    option: ['admin:flow:update', 'admin:flow:delete'],
  });

  const baseColumns: ProColumns<FlowInfo>[] = [
    {
      title: '序号',
      dataIndex: 'index',
      width: 70,
      search: false,
      render: (_, __, index) => index + 1,
    },
    {
      title: '技能名称',
      dataIndex: 'description',
      width: 150,
    },
    {
      title: '工作流ID',
      dataIndex: 'flow_id',
      width: 200,
      search: false,
      render: (_, record) => (
        <Space size={4}>
          {record.description === PINNED_DESCRIPTION && (
            <VerticalAlignTopOutlined style={{ color: '#ff7a00' }} />
          )}
          <span>{record.flow_id}</span>
        </Space>
      ),
    },
  ];

  const tailColumns: ProColumns<FlowInfo>[] = [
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
          disabled={!access.hasPermission('admin:flow:status')}
          onChange={async (checked) => {
            try {
              await toggleFlowStatus?.(record.id, checked ? 1 : 0);
              (activeTab === 'qna'
                ? qnaActionRef
                : creationActionRef
              ).current?.reload();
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
      render: (_, record) =>
        dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss'),
    },
  ];

  const qnaColumns = filterColumns([
    ...baseColumns,
    ...tailColumns,
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {access.hasPermission('admin:flow:update') && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setEditFlowId(record.id);
                setEditOpen(true);
              }}
            >
              编辑
            </Button>
          )}
          {access.hasPermission('admin:flow:delete') && (
            <Popconfirm
              title="确认删除该技能？"
              onConfirm={async () => {
                try {
                  await removeFlow?.(record.id);
                  qnaActionRef.current?.reload();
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
  ]);
  const creationColumns = filterColumns([
    ...baseColumns,
    {
      title: '步骤数',
      dataIndex: 'step_count',
      width: 100,
      search: false,
      render: (_, record) => <Tag color="blue">{record.step_count} 步</Tag>,
    },
    ...tailColumns,
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {access.hasPermission('admin:flow:update') && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setCreationEditFlowId(record.id);
                setAddOpen(true);
              }}
            >
              编辑
            </Button>
          )}
          {access.hasPermission('admin:flow:delete') && (
            <Popconfirm
              title="确认删除该技能？"
              onConfirm={async () => {
                try {
                  await removeFlow?.(record.id);
                  creationActionRef.current?.reload();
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
  ]);

  const fetchQnAList = async (params: any) => {
    const result = await fetchFlowList?.({
      page: String(params.current || 1),
      page_size: String(params.pageSize || 10),
      status: params.status,
      description: params.description,
      type: '1',
    });
    const sorted = [...(result?.data ?? [])].sort((a, b) =>
      a.description === PINNED_DESCRIPTION
        ? -1
        : b.description === PINNED_DESCRIPTION
        ? 1
        : 0,
    );
    return { data: sorted, success: true, total: result?.total ?? 0 };
  };

  const fetchCreationList = async (params: any) => {
    const result = await fetchFlowList?.({
      page: String(params.current || 1),
      page_size: String(params.pageSize || 10),
      status: params.status,
      description: params.description,
      type: '0',
    });
    return {
      data: result?.data ?? [],
      success: true,
      total: result?.total ?? 0,
    };
  };

  return (
    <PageContainer
      header={{
        title: '技能管理',
        subTitle: '管理小程序问答页面和创作页面的技能配置',
      }}
    >
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'qna',
            label: '问答页面技能',
            children: (
              <>
                <ProTable<FlowInfo>
                  headerTitle="问答技能列表"
                  actionRef={qnaActionRef}
                  rowKey="id"
                  debounceTime={300}
                  search={{ labelWidth: 'auto' }}
                  toolBarRender={() => [
                    access.hasPermission('admin:flow:create') && (
                      <Button
                        key="add"
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => {
                          setEditFlowId(null);
                          setEditOpen(true);
                        }}
                      >
                        新建技能
                      </Button>
                    ),
                  ]}
                  request={fetchQnAList}
                  columns={qnaColumns}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total: number) => `共 ${total} 条`,
                  }}
                />
              </>
            ),
          },
          {
            key: 'creation',
            label: '创作页面技能',
            children: (
              <>
                <ProTable<FlowInfo>
                  headerTitle="创作技能列表"
                  actionRef={creationActionRef}
                  rowKey="id"
                  debounceTime={300}
                  search={{ labelWidth: 'auto' }}
                  toolBarRender={() => [
                    access.hasPermission('admin:flow:create') && (
                      <Button
                        key="add"
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => {
                          setCreationEditFlowId(null);
                          setAddOpen(true);
                        }}
                      >
                        新建技能
                      </Button>
                    ),
                  ]}
                  request={fetchCreationList}
                  columns={creationColumns}
                  pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total: number) => `共 ${total} 条`,
                  }}
                />
              </>
            ),
          },
        ]}
      />
      <QnAEditModal
        open={editOpen}
        flowId={editFlowId}
        onCancel={() => setEditOpen(false)}
        onSuccess={() => {
          setEditOpen(false);
          qnaActionRef.current?.reload();
          creationActionRef.current?.reload();
        }}
      />
      <CreationAddModal
        open={addOpen}
        flowId={creationEditFlowId}
        onCancel={() => {
          setAddOpen(false);
          setCreationEditFlowId(null);
        }}
        onSuccess={() => {
          setAddOpen(false);
          setCreationEditFlowId(null);
          creationActionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default SkillPage;
