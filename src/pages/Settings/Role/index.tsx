import {
  batchDeleteRole,
  createRole,
  deleteRole,
  exportRole,
  getRoleList,
  updateRole,
  updateRoleStatus,
} from '@/services/role';
import type { RoleInfo, RoleListParams } from '@/types';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  MoreOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import {
  Button,
  Dropdown,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Switch,
} from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';

const RoleList: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<RoleInfo | null>(null);
  const [form] = Form.useForm();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const handleEdit = (record: RoleInfo) => {
    setCurrentRecord(record);
    form.setFieldsValue({
      code: record.code,
      name: record.name,
      permissionKey: record.permissionKey,
      sort: record.sort,
      status: record.status,
      remark: record.remark,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRole(id);
      message.success('删除成功');
      actionRef.current?.reload();
    } catch (error) {
      console.error('删除失败');
    }
  };

  const handleBatchDelete = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要删除的角色');
      return;
    }
    try {
      await batchDeleteRole(selectedRowKeys as number[]);
      message.success('批量删除成功');
      setSelectedRowKeys([]);
      actionRef.current?.reload();
    } catch (error) {
      console.error('批量删除失败');
    }
  };

  const handleAdd = () => {
    setCurrentRecord(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (currentRecord) {
        await updateRole({
          id: currentRecord.id,
          ...values,
        });
        message.success('更新成功');
      } else {
        await createRole(values);
        message.success('创建成功');
      }
      setModalVisible(false);
      actionRef.current?.reload();
    } catch (error) {
      console.error('操作失败');
    }
  };

  const handleStatusChange = async (record: RoleInfo, checked: boolean) => {
    try {
      await updateRoleStatus({ id: record.id, status: checked ? 1 : 0 });
      message.success('状态更新成功');
      actionRef.current?.reload();
    } catch (error) {
      console.error('状态更新失败');
    }
  };

  const handleExport = async () => {
    try {
      const params: RoleListParams = {};
      const res = await exportRole(params);
      const blob = new Blob([res as any], { type: 'application/vnd.ms-excel' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `角色列表_${dayjs().format('YYYYMMDD')}.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
    } catch (error) {
      console.error('导出失败');
    }
  };

  const columns: ProColumns<RoleInfo>[] = [
    {
      title: '角色编号',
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
      title: '权限字符',
      dataIndex: 'permissionKey',
      width: 150,
    },
    {
      title: '显示顺序',
      dataIndex: 'sort',
      width: 100,
      sorter: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '正常', value: 1 },
          { label: '禁用', value: 0 },
        ],
      },
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          onChange={(checked) => handleStatusChange(record, checked)}
        />
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 180,
      valueType: 'dateTimeRange',
      search: {
        transform: (value) => {
          return {
            createTimeStart: value[0],
            createTimeEnd: value[1],
          };
        },
      },
    },
    {
      title: '操作',
      valueType: 'option',
      width: 200,
      render: (_, record) => [
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 修改
        </a>,
        <Popconfirm
          key="delete"
          title="确认删除？"
          description="删除后无法恢复"
          onConfirm={() => handleDelete(record.id)}
        >
          <a style={{ color: '#ff4d4f' }}>
            <DeleteOutlined /> 删除
          </a>
        </Popconfirm>,
        <Dropdown
          key="more"
          menu={{
            items: [
              {
                key: 'assign',
                label: '分配权限',
              },
              {
                key: 'assignUser',
                label: '分配用户',
              },
            ],
          }}
        >
          <a>
            <MoreOutlined /> 更多
          </a>
        </Dropdown>,
      ],
    },
  ];

  return (
    <PageContainer breadcrumbRender={() => null}>
      <ProTable<RoleInfo>
        headerTitle="角色列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys),
        }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAdd}
          >
            新增
          </Button>,
          <Button key="edit" icon={<EditOutlined />}>
            修改
          </Button>,
          <Popconfirm
            key="batchDelete"
            title="确认批量删除？"
            description={`将删除 ${selectedRowKeys.length} 条角色`}
            onConfirm={handleBatchDelete}
          >
            <Button danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>,
          <Button
            key="export"
            icon={<DownloadOutlined />}
            onClick={handleExport}
          >
            导出
          </Button>,
        ]}
        request={async (params) => {
          const res = await getRoleList(params as RoleListParams);
          return { data: res.list, success: true, total: res.total };
        }}
        columns={columns}
      />

      <Modal
        title={currentRecord ? '编辑角色' : '新增角色'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="code" label="角色编号">
            <Input placeholder="自动生成" disabled={!!currentRecord} />
          </Form.Item>
          <Form.Item name="name" label="角色名称" rules={[{ required: true }]}>
            <Input placeholder="请输入角色名称" />
          </Form.Item>
          <Form.Item
            name="permissionKey"
            label="权限字符"
            rules={[{ required: true }]}
          >
            <Input placeholder="如：admin、common" />
          </Form.Item>
          <Form.Item name="sort" label="显示顺序" rules={[{ required: true }]}>
            <InputNumber
              style={{ width: '100%' }}
              placeholder="数字越小越靠前"
            />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="正常" unCheckedChildren="禁用" />
          </Form.Item>
          <Form.Item name="remark" label="备注">
            <Input.TextArea placeholder="请输入备注" rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default RoleList;
