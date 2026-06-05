/**
 * 菜单编辑弹窗（支持新建和编辑）
 */

import { createMenu, updateMenu } from '@/services/menu';
import type { CreateMenuParams, MenuInfo, UpdateMenuParams } from '@/types';
import { Form, Input, InputNumber, message, Modal, Select, Switch } from 'antd';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: MenuInfo | null;
  menuList: MenuInfo[];
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  menuList,
  onVisibleChange,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEdit = !!currentRecord;

  useEffect(() => {
    if (visible && currentRecord) {
      form.setFieldsValue({
        name: currentRecord.name,
        menu_type: currentRecord.menu_type,
        parent_id: currentRecord.parent_id || undefined,
        sort: currentRecord.sort,
        component: currentRecord.component,
        status: currentRecord.status === 1,
        icon: currentRecord.icon,
        route_path: currentRecord.route_path,
      });
    } else if (visible) {
      form.resetFields();
      form.setFieldsValue({
        menu_type: 2,
        sort: 0,
        status: true,
      });
    }
  }, [visible, currentRecord, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      if (isEdit && currentRecord) {
        const updateData: UpdateMenuParams = {
          name: values.name,
          menu_type: values.menu_type,
          parent_id: values.parent_id || 0,
          sort: values.sort,
          component: values.component,
          status: values.status ? 1 : 0,
          icon: values.icon,
          route_path: values.route_path,
        };
        await updateMenu(currentRecord.id, updateData);
        message.success('更新成功');
      } else {
        const createData: CreateMenuParams = {
          name: values.name,
          menu_type: values.menu_type,
          parent_id: values.parent_id || 0,
          sort: values.sort,
          component: values.component || '',
          status: values.status ? 1 : 0,
          icon: values.icon || '',
          route_path: values.route_path || '',
        };
        await createMenu(createData);
        message.success('创建成功');
      }

      onVisibleChange(false);
      onSuccess();
    } catch (error) {
      // 拦截器统一处理错误提示
    } finally {
      setLoading(false);
    }
  };

  // 递归获取所有菜单选项
  const getMenuOptions = (menus: MenuInfo[], level = 0): any[] => {
    const options: any[] = [];
    menus.forEach((menu) => {
      options.push({
        label: `${'　'.repeat(level)}${menu.name}`,
        value: menu.id,
      });
      if (menu.children && menu.children.length > 0) {
        options.push(...getMenuOptions(menu.children, level + 1));
      }
    });
    return options;
  };

  return (
    <Modal
      title={isEdit ? '编辑菜单' : '新建菜单'}
      open={visible}
      onOk={handleSubmit}
      onCancel={() => onVisibleChange(false)}
      confirmLoading={loading}
      width={600}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="菜单名称" rules={[{ required: true }]}>
          <Input placeholder="请输入菜单名称" />
        </Form.Item>
        <Form.Item name="menu_type" label="类型" rules={[{ required: true }]}>
          <Select
            options={[
              { label: '目录', value: 1 },
              { label: '菜单', value: 2 },
            ]}
          />
        </Form.Item>
        <Form.Item name="parent_id" label="父级菜单">
          <Select
            allowClear
            placeholder="请选择父级菜单（不选则为顶级菜单）"
            options={getMenuOptions(menuList)}
          />
        </Form.Item>
        <Form.Item name="sort" label="排序" rules={[{ required: true }]}>
          <InputNumber
            style={{ width: '100%' }}
            placeholder="数字越小越靠前"
            min={0}
          />
        </Form.Item>
        <Form.Item name="route_path" label="路由路径">
          <Input placeholder="如：/system/user" />
        </Form.Item>
        <Form.Item name="component" label="组件路径">
          <Input placeholder="如：views/system/user/index.vue" />
        </Form.Item>
        <Form.Item name="icon" label="图标">
          <Input placeholder="如：UserOutlined" />
        </Form.Item>
        <Form.Item name="status" label="状态" valuePropName="checked">
          <Switch checkedChildren="正常" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditModal;
