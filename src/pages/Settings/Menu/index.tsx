import {
  createMenu,
  deleteMenu,
  getMenuList,
  updateMenu,
  updateMenuSort,
} from '@/services/menu';
import type { MenuInfo, MenuListParams } from '@/types';
import {
  DeleteOutlined,
  DownOutlined,
  EditOutlined,
  PlusOutlined,
  SaveOutlined,
  UpOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import {
  Button,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Popconfirm,
  Select,
  Switch,
  Tag,
} from 'antd';
import React, { useRef, useState } from 'react';

const MenuList: React.FC = () => {
  const actionRef = useRef<ActionType>();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<MenuInfo | null>(null);
  const [form] = Form.useForm();
  const [menuList, setMenuList] = useState<MenuInfo[]>([]);
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);

  const fetchMenuList = async (params?: MenuListParams) => {
    try {
      const res = await getMenuList(params);
      setMenuList(res);
      return { data: res, success: true };
    } catch (error) {
      console.error('获取菜单列表失败');
      return { data: [], success: false };
    }
  };

  const handleEdit = (record: MenuInfo) => {
    setCurrentRecord(record);
    form.setFieldsValue({
      name: record.name,
      type: record.type,
      parentId: record.parentId,
      sort: record.sort,
      permission: record.permission,
      componentPath: record.componentPath,
      status: record.status,
      icon: record.icon,
      path: record.path,
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteMenu(id);
      message.success('删除成功');
      fetchMenuList();
    } catch (error) {
      console.error('删除失败');
    }
  };

  const handleAdd = (parentId?: number) => {
    setCurrentRecord(null);
    form.resetFields();
    if (parentId) {
      form.setFieldsValue({ parentId });
    }
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (currentRecord) {
        await updateMenu({
          id: currentRecord.id,
          ...values,
        });
        message.success('更新成功');
      } else {
        await createMenu(values);
        message.success('创建成功');
      }
      setModalVisible(false);
      fetchMenuList();
    } catch (error) {
      console.error('操作失败');
    }
  };

  const handleSortChange = async (record: MenuInfo, newSort: number) => {
    try {
      await updateMenuSort({ id: record.id, sort: newSort });
      message.success('排序更新成功');
      fetchMenuList();
    } catch (error) {
      console.error('排序更新失败');
    }
  };

  const handleStatusChange = async (record: MenuInfo, checked: boolean) => {
    try {
      await updateMenu({
        id: record.id,
        status: checked ? 1 : 0,
      });
      message.success('状态更新成功');
      fetchMenuList();
    } catch (error) {
      console.error('状态更新失败');
    }
  };

  const columns: ProColumns<MenuInfo>[] = [
    {
      title: '菜单名称',
      dataIndex: 'name',
      width: 200,
      ellipsis: true,
    },
    {
      title: '类型',
      dataIndex: 'type',
      width: 100,
      valueType: 'select',
      fieldProps: {
        options: [
          { label: '目录', value: 'directory' },
          { label: '菜单', value: 'menu' },
          { label: '按钮', value: 'button' },
        ],
      },
      render: (_, record) => {
        const typeMap: Record<string, { label: string; color: string }> = {
          directory: { label: '目录', color: 'blue' },
          menu: { label: '菜单', color: 'green' },
          button: { label: '按钮', color: 'orange' },
        };
        const type = typeMap[record.type] || {
          label: record.type,
          color: 'default',
        };
        return <Tag color={type.color}>{type.label}</Tag>;
      },
    },
    {
      title: '排序',
      dataIndex: 'sort',
      width: 120,
      render: (_, record) => (
        <InputNumber
          size="small"
          value={record.sort}
          min={0}
          onChange={(value) => handleSortChange(record, value || 0)}
          style={{ width: 80 }}
        />
      ),
    },
    {
      title: '权限标识',
      dataIndex: 'permission',
      width: 200,
      ellipsis: true,
      search: false,
    },
    {
      title: '组件路径',
      dataIndex: 'componentPath',
      width: 200,
      ellipsis: true,
      search: false,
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
      title: '操作',
      valueType: 'option',
      width: 200,
      render: (_, record) => [
        <a key="edit" onClick={() => handleEdit(record)}>
          <EditOutlined /> 修改
        </a>,
        <a key="add" onClick={() => handleAdd(record.id)}>
          <PlusOutlined /> 新增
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
      ],
    },
  ];

  return (
    <PageContainer breadcrumbRender={() => null}>
      <ProTable<MenuInfo>
        headerTitle="菜单列表"
        actionRef={actionRef}
        rowKey="id"
        search={{ labelWidth: 'auto' }}
        toolBarRender={() => [
          <Button
            key="add"
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => handleAdd()}
          >
            新增
          </Button>,
          <Button key="save" icon={<SaveOutlined />}>
            保存排序
          </Button>,
          <Button
            key="expand"
            icon={expandedKeys.length > 0 ? <UpOutlined /> : <DownOutlined />}
            onClick={() => {
              if (expandedKeys.length > 0) {
                setExpandedKeys([]);
              } else {
                setExpandedKeys(menuList.map((item) => item.id));
              }
            }}
          >
            {expandedKeys.length > 0 ? '折叠' : '展开/折叠'}
          </Button>,
        ]}
        request={async (params) => {
          return fetchMenuList(params as MenuListParams);
        }}
        columns={columns}
        pagination={false}
        expandable={{
          expandedRowKeys: expandedKeys,
          onExpand: (expanded, record) => {
            if (expanded) {
              setExpandedKeys([...expandedKeys, record.id]);
            } else {
              setExpandedKeys(expandedKeys.filter((key) => key !== record.id));
            }
          },
        }}
      />

      <Modal
        title={currentRecord ? '编辑菜单' : '新增菜单'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="菜单名称" rules={[{ required: true }]}>
            <Input placeholder="请输入菜单名称" />
          </Form.Item>
          <Form.Item name="type" label="类型" rules={[{ required: true }]}>
            <Select
              options={[
                { label: '目录', value: 'directory' },
                { label: '菜单', value: 'menu' },
                { label: '按钮', value: 'button' },
              ]}
            />
          </Form.Item>
          <Form.Item name="parentId" label="父级菜单">
            <Select
              allowClear
              placeholder="请选择父级菜单"
              options={menuList.map((item) => ({
                label: item.name,
                value: item.id,
              }))}
            />
          </Form.Item>
          <Form.Item name="sort" label="排序" rules={[{ required: true }]}>
            <InputNumber
              style={{ width: '100%' }}
              placeholder="数字越小越靠前"
            />
          </Form.Item>
          <Form.Item name="permission" label="权限标识">
            <Input placeholder="如：system:user:list" />
          </Form.Item>
          <Form.Item name="componentPath" label="组件路径">
            <Input placeholder="如：system/user/index" />
          </Form.Item>
          <Form.Item name="icon" label="图标">
            <Input placeholder="如：UserOutlined" />
          </Form.Item>
          <Form.Item name="path" label="路由路径">
            <Input placeholder="如：/system/user" />
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch checkedChildren="正常" unCheckedChildren="禁用" />
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default MenuList;
