import {
  createAdmin,
  deleteAdmin,
  getAdminList,
  resetAdminPassword,
  updateAdmin,
} from '@/services/admin';
import type { AdminInfo } from '@/types';
import {
  DeleteOutlined,
  EditOutlined,
  KeyOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Button, Form, Input, message, Modal, Popconfirm, Select } from 'antd';
import React, { useEffect, useRef, useState } from 'react';

const AdminManagement: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [adminList, setAdminList] = useState<AdminInfo[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<AdminInfo | null>(null);
  const [form] = Form.useForm();

  const fetchAdminList = async () => {
    try {
      const res = await getAdminList();
      setAdminList(res);
    } catch (error) {
      console.error('获取管理员列表失败', error);
    }
  };

  const handleEdit = (record: AdminInfo) => {
    setCurrentRecord(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteAdmin(id);
      message.success('删除成功');
      fetchAdminList();
    } catch (error) {
      console.error('删除失败');
    }
  };

  const handleResetPassword = async (id: number) => {
    try {
      await resetAdminPassword(id);
      message.success('密码已重置为默认密码');
    } catch (error) {
      console.error('重置失败');
    }
  };

  useEffect(() => {
    fetchAdminList();
  }, []);

  const columns: ProColumns<AdminInfo>[] = [
    {
      title: '账号',
      dataIndex: 'username',
      width: 150,
    },
    {
      title: '角色',
      dataIndex: 'role',
      width: 120,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '超级管理员', value: 'super' },
          { label: '普通管理员', value: 'normal' },
        ],
      },
      render: (_, record) => (
        <span
          style={{ color: record.role === 'super' ? '#faad14' : '#1677ff' }}
        >
          {record.role === 'super' ? '超级管理员' : '普通管理员'}
        </span>
      ),
    },
    {
      title: '最后登录IP',
      dataIndex: 'lastLoginIp',
      width: 150,
      search: false,
    },
    {
      title: '最后登录时间',
      dataIndex: 'lastLoginTime',
      width: 180,
      search: false,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 80,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '启用', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      render: (_, record) => (
        <span style={{ color: record.status === 1 ? '#52c41a' : '#ff4d4f' }}>
          {record.status === 1 ? '启用' : '禁用'}
        </span>
      ),
    },
    {
      title: '操作',
      valueType: 'option',
      width: 250,
      render: (_, record) => [
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 编辑
        </a>,
        <a key="reset" onClick={() => handleResetPassword(record.id)}>
          <KeyOutlined /> 重置密码
        </a>,
        <Popconfirm
          key="delete"
          title="确认删除？"
          onConfirm={() => handleDelete(record.id)}
        >
          <a style={{ color: record.role === 'super' ? '#d9d9d9' : undefined }}>
            <DeleteOutlined /> 删除
          </a>
        </Popconfirm>,
      ],
    },
  ];

  const handleAdd = () => {
    setCurrentRecord(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (currentRecord) {
        await updateAdmin({ id: currentRecord.id, ...values });
        message.success('更新成功');
      } else {
        await createAdmin(values);
        message.success('创建成功');
      }
      setModalVisible(false);
      fetchAdminList();
    } catch (error) {
      console.error('操作失败', error);
    }
  };

  return (
    <PageContainer
      breadcrumbRender={() => null}
      tabList={[
        { key: 'admin', tab: '管理员管理' },
        { key: 'config', tab: '通用配置' },
        { key: 'security', tab: '安全设置' },
      ]}
    >
      <ProTable<AdminInfo>
        headerTitle="管理员列表"
        actionRef={actionRef}
        rowKey="id"
        search={false}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            新增管理员
          </Button>,
        ]}
        dataSource={adminList}
        columns={columns}
        pagination={false}
      />

      <Modal
        title={currentRecord ? '编辑管理员' : '新增管理员'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="username" label="账号" rules={[{ required: true }]}>
            <Input disabled={!!currentRecord} />
          </Form.Item>
          {!currentRecord && (
            <Form.Item
              name="password"
              label="密码"
              rules={[{ required: true }]}
            >
              <Input.Password />
            </Form.Item>
          )}
          <Form.Item name="role" label="角色" rules={[{ required: true }]}>
            <Select
              options={[
                { label: '超级管理员', value: 'super' },
                { label: '普通管理员', value: 'normal' },
              ]}
            />
          </Form.Item>
          <Form.Item name="status" label="状态" rules={[{ required: true }]}>
            <Select
              options={[
                { label: '启用', value: 1 },
                { label: '禁用', value: 0 },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default AdminManagement;
