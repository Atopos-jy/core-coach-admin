/**
 * 用户管理列表页面
 */
import { useColumnPermission } from '@/hooks';
import type { UserItem, UserListParams } from '@/types';
import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import type {
  ActionType,
  ProColumns,
  ProFormInstance,
} from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel, useNavigate, useSearchParams } from '@umijs/max';
import { Avatar, Button, Modal, Switch, Tag, message } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';
import EditModal from '../components/EditModal';

const UserList: React.FC = () => {
  const access = useAccess();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { tagList, fetchTagList } = useModel('tag');
  const {
    userList,
    fetchUserList,
    updateUserPermissionStatus,
    batchUpdateUserPermissionStatus,
    removeUser,
  } = useModel('user');
  const actionRef = useRef<ActionType>();
  const formRef = useRef<ProFormInstance>();
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editUserRecord, setEditUserRecord] = useState<UserItem | null>(null);
  const [batchModalVisible, setBatchModalVisible] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [batchStatus, setBatchStatus] = useState<number | null>(null);

  useEffect(() => {
    if (access.hasPermission('admin:tag:list')) {
      fetchTagList({ current: 1, pageSize: 100 });
    }
  }, []);

  // 从 URL 参数初始化搜索条件
  useEffect(() => {
    const tagId = searchParams.get('tag_id');
    if (tagId && formRef.current) {
      formRef.current.setFieldsValue({ tag_id: Number(tagId) });
      formRef.current.submit();
    }
  }, [searchParams]);

  const handleEdit = (record: UserItem) => {
    setEditUserRecord(record);
    setEditModalVisible(true);
  };

  const handleEditSuccess = () => {
    setEditModalVisible(false);
    setEditUserRecord(null);
    actionRef.current?.reload();
  };

  const handleEditCancel = () => {
    setEditModalVisible(false);
    setEditUserRecord(null);
  };

  const handleDelete = (record: UserItem) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户"${record.nick_name}"吗？此操作不可恢复。`,
      okText: '确定',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await removeUser(record.id);
          actionRef.current?.reload();
        } catch {
          // 错误提示已在 request 拦截器统一处理
        }
      },
    });
  };

  const handleStatusChange = async (record: UserItem, newStatus: number) => {
    if (newStatus === 0) {
      Modal.confirm({
        title: '确认禁用用户权限',
        content: `禁用用户"${record.nick_name}"的权限后，用户仍可登录系统，但无法使用小程序功能。确定要继续吗？`,
        okText: '确定禁用',
        cancelText: '取消',
        okButtonProps: { danger: true },
        onOk: async () => {
          try {
            await updateUserPermissionStatus(record.id, newStatus as 0 | 1);
            actionRef.current?.reload();
            if (access.hasPermission('admin:tag:list')) {
              fetchTagList({ current: 1, pageSize: 100 });
            }
          } catch {
            // 错误提示已在 request 拦截器统一处理
          }
        },
      });
      return;
    }

    if (newStatus === 1) {
      const tag = record.tag_id
        ? tagList.find((t) => t.id === record.tag_id)
        : null;

      if (record.tag_id && !tag) {
        message.error('无法启用：关联的标签已删除。请先更新用户的标签。');
        return;
      }

      if (record.tag_id && tag && tag.status === 0) {
        message.error(
          '无法启用：关联的标签已禁用。请先启用标签或更新用户的标签。',
        );
        return;
      }
    }

    try {
      await updateUserPermissionStatus(record.id, newStatus as 0 | 1);
      actionRef.current?.reload();
      if (access.hasPermission('admin:tag:list')) {
        fetchTagList({ current: 1, pageSize: 100 });
      }
    } catch {
      // 错误提示已在 request 拦截器统一处理
    }
  };

  const { filterColumns } = useColumnPermission({
    status: 'admin:user:status',
    option: ['admin:user:detail', 'admin:user:update', 'admin:user:delete'],
  });

  const allColumns: ProColumns<UserItem>[] = [
    {
      title: '用户ID',
      dataIndex: 'account',
      width: 100,
    },
    {
      title: '头像',
      dataIndex: 'avatar_url',
      width: 80,
      search: false,
      render: (_, record) => <Avatar src={record.avatar_url} size={40} />,
    },
    {
      title: '昵称',
      dataIndex: 'nick_name',
      width: 120,
    },
    {
      title: '会员标签',
      dataIndex: 'tag_id',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: tagList.map((tag) => ({ label: tag.tag_name, value: tag.id })),
        allowClear: true,
        placeholder: '请选择标签',
      },
      render: (_, record) => {
        if (!record.tag_name || record.tag_name === '未设置') {
          return <span className="text-gray-400">未设置</span>;
        }
        return <Tag color={record.tag_color || '#999'}>{record.tag_name}</Tag>;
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
          disabled={!access.hasPermission('admin:user:status')}
          onChange={async (checked) => {
            await handleStatusChange(record, checked ? 1 : 0);
          }}
        />
      ),
    },
    {
      title: '最大设备数',
      dataIndex: 'max_login_count',
      width: 100,
      search: false,
    },
    {
      title: '最后登录时间',
      dataIndex: 'last_login_time',
      width: 170,
      search: false,
      render: (_, record) =>
        record.last_login_time
          ? dayjs(record.last_login_time).format('YYYY-MM-DD HH:mm:ss')
          : '-',
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 180,
      valueType: 'dateRange',
      search: {
        transform: (value) => ({
          start_date: value[0],
          end_date: value[1],
        }),
      },
      fieldProps: {
        format: 'YYYY-MM-DD',
      },
      render: (_, record) =>
        record.created_at
          ? dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss')
          : '-',
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      fixed: 'right',
      render: (_, record) => [
        access.hasPermission('admin:user:detail') && (
          <a
            key="view"
            onClick={() => navigate(`/user/detail/${record.id}`)}
            style={{ color: '#1677ff' }}
          >
            <EyeOutlined /> 查看
          </a>
        ),
        access.hasPermission('admin:user:update') && (
          <a
            key="edit"
            onClick={() => handleEdit(record)}
            style={{ color: '#fa8c16' }}
          >
            <EditOutlined /> 编辑
          </a>
        ),
        access.hasPermission('admin:user:delete') && (
          <a
            key="delete"
            onClick={() => handleDelete(record)}
            style={{ color: '#ff4d4f' }}
          >
            <DeleteOutlined /> 删除
          </a>
        ),
      ],
    },
  ];

  const columns = filterColumns(allColumns);

  const handleBatchUpdateStatus = async () => {
    if (batchStatus === null) {
      message.error('请选择要修改的状态');
      return;
    }

    if (batchStatus === 1) {
      const invalidUsers = selectedRowKeys.filter((key) => {
        const user = userList.find((u) => u.id === key);
        if (!user) return false;
        const tag = user.tag_id
          ? tagList.find((t) => t.id === user.tag_id)
          : null;
        return user.tag_id && (!tag || tag.status === 0);
      });

      if (invalidUsers.length > 0) {
        message.error(
          `${invalidUsers.length} 个用户的关联标签无效，无法启用。请先更新这些用户的标签。`,
        );
        return;
      }
    }

    try {
      await batchUpdateUserPermissionStatus(
        selectedRowKeys as number[],
        batchStatus as 0 | 1,
      );
      setBatchModalVisible(false);
      setBatchStatus(null);
      setSelectedRowKeys([]);
      actionRef.current?.reload();
      if (access.hasPermission('admin:tag:list')) {
        fetchTagList({ current: 1, pageSize: 100 });
      }
    } catch {
      // 错误提示已在 request 拦截器统一处理
    }
  };

  return (
    <PageContainer>
      <ProTable<UserItem>
        headerTitle="用户列表"
        actionRef={actionRef}
        formRef={formRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:user:status') && (
            <Button
              key="batch"
              type="primary"
              disabled={selectedRowKeys.length === 0}
              onClick={() => setBatchModalVisible(true)}
            >
              批量修改权限状态
            </Button>
          ),
        ]}
        request={async (params) => {
          const queryParams: UserListParams = {
            page: params.current,
            page_size: params.pageSize,
            nick_name: params.nick_name,
            tag_id: params.tag_id,
            start_date: params.start_date,
            end_date: params.end_date,
          };
          const res = await fetchUserList(queryParams);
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
        userRecord={editUserRecord}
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
        <p>已选择 {selectedRowKeys.length} 位用户</p>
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

export default UserList;
