import {
  batchUpdateCoachStatus,
  deleteUser,
  exportCoachList,
  getCoachList,
} from '@/services/user';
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
        try {
          await deleteUser(record.id);
          message.success('删除成功');
          actionRef.current?.reload();
        } catch (error) {
          message.error('删除失败');
        }
      },
    });
  };

  const columns: ProColumns<UserInfo>[] = [
    {
      title: '用户ID',
      dataIndex: 'id',
      width: 100,
      search: false,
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
      search: false,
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
          onChange={async () => {
            try {
              // TODO: 调用更新状态接口
              // await updateUserStatus(record.id, checked ? 1 : 0);
              message.success('状态更新成功');
              actionRef.current?.reload();
            } catch (error) {
              message.error('状态更新失败');
            }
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

  const handleBatchUpdateStatus = async () => {
    if (batchStatus === null) {
      message.error('请选择要修改的状态');
      return;
    }
    try {
      await batchUpdateCoachStatus({
        ids: selectedRowKeys as number[],
        status: batchStatus,
      });
      message.success('批量修改成功');
      setBatchModalVisible(false);
      setBatchStatus(null);
      setSelectedRowKeys([]);
      actionRef.current?.reload();
    } catch (error) {
      message.error('批量修改失败');
    }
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
            批量修改状态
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
          const res = await getCoachList(params as CoachListParams);
          return { data: res.list, success: true, total: res.total };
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
        title="批量修改状态"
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
            选择状态：
          </label>
          <div style={{ display: 'flex', gap: 16 }}>
            <Button
              type={batchStatus === 1 ? 'primary' : 'default'}
              onClick={() => setBatchStatus(1)}
            >
              启用
            </Button>
            <Button
              type={batchStatus === 0 ? 'primary' : 'default'}
              onClick={() => setBatchStatus(0)}
            >
              禁用
            </Button>
          </div>
        </div>
      </Modal>
    </PageContainer>
  );
};

export default CoachList;
