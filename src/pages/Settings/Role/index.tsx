import { useColumnPermission } from '@/hooks/useColumnPermission';
import { deleteRole, getRoleList, updateRoleStatus } from '@/services/role';
import type { RoleInfo } from '@/types';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useAccess, useModel } from '@umijs/max';
import { Button, message, Popconfirm, Switch } from 'antd';
import React, { useRef, useState } from 'react';
import EditModal from './components/EditModal';
import PermissionModal from './components/PermissionModal';

const RoleManagement: React.FC = () => {
  const access = useAccess();
  const actionRef = useRef<ActionType>();
  const { refreshRoleList } = useModel('role');
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<RoleInfo | null>(null);

  // 权限配置弹窗
  const [permissionModalVisible, setPermissionModalVisible] = useState(false);
  const [permissionRoleId, setPermissionRoleId] = useState<number | null>(null);
  const [permissionRoleName, setPermissionRoleName] = useState('');

  const handleEdit = (record: RoleInfo) => {
    setCurrentRecord(record);
    setModalVisible(true);
  };

  const handlePermission = (record: RoleInfo) => {
    setPermissionRoleId(record.id);
    setPermissionRoleName(record.name);
    setPermissionModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRole(id);
      message.success('删除成功');
      actionRef.current?.reload();
      refreshRoleList();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const handleStatusChange = async (record: RoleInfo, checked: boolean) => {
    try {
      await updateRoleStatus(record.id, checked ? 1 : 0);
      message.success(`${record.name} 状态更新为${checked ? '启用' : '禁用'}`);
      actionRef.current?.reload();
      refreshRoleList();
    } catch (error) {
      // 拦截器统一处理错误提示
    }
  };

  const { filterColumns } = useColumnPermission({
    status: 'admin:role:status',
    option: ['admin:role:update', 'admin:role:auth', 'admin:role:delete'],
  });

  const allColumns: ProColumns<RoleInfo>[] = [
    {
      title: '角色ID',
      dataIndex: 'id',
      width: 80,
      search: false,
    },
    {
      title: '角色名称',
      dataIndex: 'name',
      width: 150,
    },
    {
      title: '角色标识',
      dataIndex: 'role_key',
      width: 150,
      search: false,
    },
    {
      title: '角色状态',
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
          disabled={!access.hasPermission('admin:role:status')}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '角色描述',
      dataIndex: 'description',
      width: 120,
      search: false,
      ellipsis: true,
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      width: 170,
      search: false,
    },
    {
      title: '操作',
      valueType: 'option',
      width: 220,
      fixed: 'right',
      render: (_, record) => [
        access.hasPermission('admin:role:update') && (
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
        access.hasPermission('admin:role:auth') && (
          <Button
            key="permission"
            type="link"
            size="small"
            icon={<SafetyOutlined />}
            onClick={() => handlePermission(record)}
          >
            分配权限
          </Button>
        ),
        access.hasPermission('admin:role:delete') &&
          (record.role_key === 'super_admin' ? (
            <Button
              key="delete"
              type="link"
              size="small"
              icon={<DeleteOutlined />}
              disabled
              title="超级管理员角色不可删除"
            >
              删除
            </Button>
          ) : (
            <Popconfirm
              key="delete"
              title="确认删除该角色？"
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
      <ProTable<RoleInfo>
        headerTitle="角色列表"
        actionRef={actionRef}
        rowKey="id"
        debounceTime={300}
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          access.hasPermission('admin:role:create') && (
            <Button
              key="add"
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setCurrentRecord(null);
                setModalVisible(true);
              }}
            >
              新增角色
            </Button>
          ),
        ]}
        request={async (params) => {
          const queryParams = {
            current: params.current,
            pageSize: params.pageSize,
            keyword: params.name, // ProTable 的 name 字段映射到后端的 keyword
            status: params.status,
          };
          const res = await getRoleList(queryParams);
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
          refreshRoleList();
        }}
      />

      <PermissionModal
        visible={permissionModalVisible}
        roleId={permissionRoleId}
        roleName={permissionRoleName}
        onCancel={() => {
          setPermissionModalVisible(false);
          setPermissionRoleId(null);
          setPermissionRoleName('');
        }}
        onSuccess={() => {
          setPermissionModalVisible(false);
          setPermissionRoleId(null);
          setPermissionRoleName('');
          actionRef.current?.reload();
          refreshRoleList();
        }}
      />
    </PageContainer>
  );
};

export default RoleManagement;
