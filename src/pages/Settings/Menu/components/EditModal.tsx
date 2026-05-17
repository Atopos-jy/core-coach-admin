import { createMenu, updateMenu } from '@/services/menu';
import type { MenuInfo } from '@/types';
import { Form, Input, InputNumber, message, Modal, Select, Switch } from 'antd';
import React, { useEffect } from 'react';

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

  useEffect(() => {
    if (visible && currentRecord) {
      form.setFieldsValue({
        name: currentRecord.name,
        type: currentRecord.type,
        parentId: currentRecord.parentId,
        sort: currentRecord.sort,
        permission: currentRecord.permission,
        componentPath: currentRecord.componentPath,
        status: currentRecord.status === 1,
        icon: currentRecord.icon,
        path: currentRecord.path,
      });
    } else if (visible && !currentRecord) {
      form.resetFields();
    }
  }, [visible, currentRecord, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const data = {
        ...values,
        status: values.status ? 1 : 0,
      };

      if (currentRecord) {
        await updateMenu({
          id: currentRecord.id,
          ...data,
        });
        message.success('更新成功');
      } else {
        await createMenu(data);
        message.success('创建成功');
      }
      onVisibleChange(false);
      onSuccess();
    } catch (error) {
      console.error('操作失败', error);
    }
  };

  // 递归获取所有菜单选项（排除按钮类型）
  const getMenuOptions = (menus: MenuInfo[], level = 0): any[] => {
    const options: any[] = [];
    menus.forEach((menu) => {
      if (menu.type !== 'button') {
        options.push({
          label: `${'　'.repeat(level)}${menu.name}`,
          value: menu.id,
        });
        if (menu.children && menu.children.length > 0) {
          options.push(...getMenuOptions(menu.children, level + 1));
        }
      }
    });
    return options;
  };

  return (
    <Modal
      title={currentRecord ? '编辑菜单' : '新增菜单'}
      open={visible}
      onOk={handleSubmit}
      onCancel={() => onVisibleChange(false)}
      width={600}
      destroyOnClose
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
        <Form.Item name="permission" label="权限标识">
          <Input placeholder="如：system:user:list" />
        </Form.Item>
        <Form.Item name="componentPath" label="组件路径">
          <Input placeholder="如：./User/List" />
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
  );
};

export default EditModal;
