import { deleteFlow, getFlowList, updateFlowStatus } from '@/services/flow';
import type { FlowInfo } from '@/types/flow';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Button, Popconfirm, Space, Switch, Tabs, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import CreationAddModal from './components/CreationAddModal';
import QnAEditModal from './components/QnAEditModal';

const SkillPage: React.FC = () => {
  const qnaActionRef = useRef<ActionType>();
  const creationActionRef = useRef<ActionType>();
  const [editOpen, setEditOpen] = useState(false);
  const [editFlowId, setEditFlowId] = useState<number | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('qna');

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
          onChange={async (checked) => {
            const newStatus = checked ? 1 : 0;
            await updateFlowStatus(record.id, newStatus);
            message.success('状态更新成功');
            record.status = newStatus;
            (activeTab === 'qna'
              ? qnaActionRef
              : creationActionRef
            ).current?.reload();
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
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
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
          <Popconfirm
            title="确认删除该技能？"
            onConfirm={async () => {
              await deleteFlow(record.id);
              message.success('删除成功');
              qnaActionRef.current?.reload();
              creationActionRef.current?.reload();
            }}
          >
            <Button type="link" danger size="small" icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const qnaColumns: ProColumns<FlowInfo>[] = [...baseColumns, ...tailColumns];
  const creationColumns: ProColumns<FlowInfo>[] = [
    ...baseColumns,
    {
      title: '步骤数',
      dataIndex: 'step_count',
      width: 100,
      search: false,
      render: (_, record) => <Tag color="blue">{record.step_count} 步</Tag>,
    },
    ...tailColumns,
  ];

  const PINNED_FLOW_ID = '7639722909792419886';

  const fetchQnAList = async (params: any) => {
    const result = await getFlowList({
      page: String(params.current || 1),
      page_size: String(params.pageSize || 10),
      status: params.status,
      type: '1',
    });
    const sorted = [...result.list].sort((a, b) =>
      a.flow_id === PINNED_FLOW_ID ? -1 : b.flow_id === PINNED_FLOW_ID ? 1 : 0,
    );
    return { data: sorted, success: true, total: result.total };
  };

  const fetchCreationList = async (params: any) => {
    const result = await getFlowList({
      page: String(params.current || 1),
      page_size: String(params.pageSize || 10),
      status: params.status,
      type: '0',
    });
    return { data: result.list, success: true, total: result.total };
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
                  search={{ labelWidth: 'auto' }}
                  toolBarRender={() => [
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
                    </Button>,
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
                  search={{ labelWidth: 'auto' }}
                  toolBarRender={() => [
                    <Button
                      key="add"
                      type="primary"
                      icon={<PlusOutlined />}
                      onClick={() => setAddOpen(true)}
                    >
                      新建技能
                    </Button>,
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
        onCancel={() => setAddOpen(false)}
        onSuccess={() => {
          setAddOpen(false);
          creationActionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default SkillPage;
