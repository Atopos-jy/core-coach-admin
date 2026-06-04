import { useColumnPermission } from '@/hooks/useColumnPermission';
import { deleteAdmin, getAdminList, updateAdmin } from '@/services/admin';
import type { AdminInfo } from '@/types';
import {
  DeleteOutlined,
  EditOutlined,
  KeyOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, message, Modal, Popconfirm, Switch, Tag } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useRef, useState } from 'react';
import EditModal from './components/EditModal';

const AdminManagement: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const { roleList, fetchRoleList } = useModel('role');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<AdminInfo | null>(null);

  useEffect(() => {
    fetchRoleList();
  }, [fetchRoleList]);

  const handleEdit = (record: AdminInfo) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAdmin(id);
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleResetPassword = async (record: AdminInfo) => {
    Modal.confirm({
      title: '确认重置密码',
      content: `确定要重置管理员"${record.username}"的密码吗？密码将重置为默认密码：123456`,
      okText: '确定重置',
      okButtonProps: { danger: true },
      cancelText: '取消',
      onOk: async () => {
        try {
          await updateAdmin(record.id, {
            account: record.account,
            username: record.username,
            email: record.email,
            role_id: record.role_id,
            status: record.status,
            password: '123456',
          });
          message.success('密码已重置为默认密码：123456');
        } catch (error) {
          // 拦截器统一处理错误提示
        }
      },
    });
  };

  const handleStatusChange = async (record: AdminInfo, checked: boolean) => {
    try {
      await updateAdmin(record.id, {
        account: record.account,
        username: record.username,
        email: record.email,
        role_id: record.role_id,
        status: checked ? 1 : 0,
      });
      message.success(
        `${record.username} 状态更新为${checked ? '启用' : '禁用'}`,
      );
      actionRef.current?.reload();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const { filterColumns } = useColumnPermission({
    status: 'admin:admin:status',
    option: ['admin:admin:update', 'admin:admin:delete'],
  });

  const allColumns: ProColumns<AdminInfo>[] = [
    {
      title: '管理员ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '登录账号',
      dataIndex: 'account',
      width: 120,
    },
    {
      title: '真实姓名',
      dataIndex: 'username',
      width: 100,
      search: false,
    },
    {
      title: '所属角色',
      dataIndex: 'role_id',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: roleList.map((role) => ({
          label: role.name,
          value: role.id,
        })),
      },
      render: (_, record) => {
        if (record.role_name) {
          return <Tag color="blue">{record.role_name}</Tag>;
        }
        const role = roleList.find((r) => r.id === record.role_id);
        return role ? <Tag color="blue">{role.name}</Tag> : <Tag>未知</Tag>;
      },
    },
    {
      title: '联系邮箱',
      dataIndex: 'email',
      width: 180,
      search: false,
    },
    {
      title: '账号状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          disabled={!access.hasPermission('admin:admin:status')}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '最近登录时间',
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
      width: 170,
      search: false,
      render: (_, record) =>
        dayjs(record.created_at).format('YYYY-MM-DD HH:mm:ss'),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 150,
      fixed: 'right',
      render: (_, record) => [
        access.hasPermission('admin:admin:update') && (
          <Button
            key="edit"
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            编辑
          </Button>
        ),
        access.hasPermission('admin:admin:update') && (
          <Button
            key="reset"
            type="link"
            size="small"
            icon={<KeyOutlined />}
            onClick={() => handleResetPassword(record)}
            style={{ color: '#faad14' }}
          >
            重置密码
          </Button>
        ),
        access.hasPermission('admin:admin:delete') &&
          (record.role_name === '超级管理员' ? (
            <Button
              key="delete"
              type="link"
              size="small"
              icon={<DeleteOutlined />}
              disabled
              title="超级管理员不可删除"
            >
              删除
            </Button>
          ) : (
            <Popconfirm
              key="delete"
              title="确认删除该管理员？"
              onConfirm={() => handleDelete(record.id)}
            >
              <Button type="link" danger size="small" icon={<DeleteOutlined />}>
                删除
              </Button>
            </Popconfirm>
          )),
      ],
    },
  ];

  const columns = filterColumns(allColumns);

  return (
    <PageContainer breadcrumbRender={false}>
      <ProTable<AdminInfo>
        headerTitle="管理员列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:admin:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setCurrentRecord(null);
                setModalVisible(true);
              }}
            >
              新增管理员
            </Button>
          ),
        ]}
        request={async (params) => {
          const queryParams = {
            page: params.current,
            page_size: params.pageSize,
            account: params.account,
            role_id: params.role_id,
            status: params.status,
          };
          const res = await getAdminList(queryParams);
          return {
            data: res.list || [],
            success: true,
            total: res.total || 0,
          };
        }}
        columns={columns}
      />

      <EditModal
        visible={modalVisible}
        currentRecord={currentRecord}
        onVisibleChange={(visible) => {
          setModalVisible(visible);
          if (!visible) setCurrentRecord(null);
        }}
        onSuccess={() => {
          setCurrentRecord(null);
          actionRef.current?.reload();
        }}
      />
    </PageContainer>
  );
};

export default AdminManagement;
