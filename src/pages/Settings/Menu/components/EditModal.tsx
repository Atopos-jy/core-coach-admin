/**
 * 菜单编辑弹窗（支持新建和编辑）
 */

import { createMenu, updateMenu } from '@/services/menu';
import type { CreateMenuParams, MenuInfo, UpdateMenuParams } from '@/types';
import {
  ModalForm,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { Form, message, Select, Switch } from 'antd';
import React, { useMemo } from 'react';

interface EditModalProps {
  visible: boolean;
  currentRecord: MenuInfo | null;
  menuList: MenuInfo[];
  onVisibleChange: (visible: boolean) => void;
  onSuccess: () => void;
}

type MenuFormValues = Omit<CreateMenuParams, 'status' | 'parent_id'> & {
  parent_id?: number;
  status: boolean;
};

interface MenuSelectOption {
  label: string;
  value: number;
}

const EditModal: React.FC<EditModalProps> = ({
  visible,
  currentRecord,
  menuList,
  onVisibleChange,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const isEdit = !!currentRecord;

  const initialValues = useMemo<Partial<MenuFormValues>>(
    () =>
      currentRecord
        ? {
            name: currentRecord.name,
            menu_type: currentRecord.menu_type,
            parent_id: currentRecord.parent_id || undefined,
            sort: currentRecord.sort,
            component: currentRecord.component,
            status: currentRecord.status === 1,
            icon: currentRecord.icon,
            route_path: currentRecord.route_path,
          }
        : { menu_type: 2, sort: 0, status: true },
    [currentRecord],
  );

  const menuOptions = useMemo<MenuSelectOption[]>(() => {
    const flatten = (menus: MenuInfo[], level = 0): MenuSelectOption[] => {
      const result: MenuSelectOption[] = [];
      menus.forEach((menu) => {
        result.push({
          label: `${'　'.repeat(level)}${menu.name}`,
          value: menu.id,
        });
        if (menu.children?.length) {
          result.push(...flatten(menu.children, level + 1));
        }
      });
      return result;
    };
    return flatten(menuList);
  }, [menuList]);

  return (
    <ModalForm<MenuFormValues>
      title={isEdit ? '编辑菜单' : '新建菜单'}
      open={visible}
      onOpenChange={onVisibleChange}
      form={form}
      initialValues={initialValues}
      onFinish={async (values) => {
        const status = values.status ? 1 : 0;
        if (isEdit && currentRecord) {
          const updateData: UpdateMenuParams = {
            name: values.name,
            menu_type: values.menu_type,
            parent_id: values.parent_id ?? 0,
            sort: values.sort,
            component: values.component,
            status,
            icon: values.icon,
            route_path: values.route_path,
          };
          await updateMenu(currentRecord.id, updateData);
          message.success('更新成功');
        } else {
          const createData: CreateMenuParams = {
            name: values.name,
            menu_type: values.menu_type,
            parent_id: values.parent_id ?? 0,
            sort: values.sort,
            component: values.component || '',
            status,
            icon: values.icon || '',
            route_path: values.route_path || '',
          };
          await createMenu(createData);
          message.success('创建成功');
        }
        onSuccess();
        return true;
      }}
      width={600}
      modalProps={{ destroyOnClose: true }}
    >
      <ProFormText
        name="name"
        label="菜单名称"
        placeholder="请输入菜单名称"
        rules={[{ required: true }]}
      />
      <ProFormSelect
        name="menu_type"
        label="类型"
        rules={[{ required: true }]}
        options={[
          { label: '目录', value: 1 },
          { label: '菜单', value: 2 },
        ]}
      />
      <Form.Item name="parent_id" label="父级菜单">
        <Select
          allowClear
          placeholder="请选择父级菜单（不选则为顶级菜单）"
          options={menuOptions}
        />
      </Form.Item>
      <ProFormDigit
        name="sort"
        label="排序"
        rules={[{ required: true }]}
        min={0}
        fieldProps={{ precision: 0 }}
      />
      <ProFormText
        name="route_path"
        label="路由路径"
        placeholder="如：/system/user"
      />
      <ProFormText
        name="component"
        label="组件路径"
        placeholder="如：src/pages/System/User/index.tsx"
      />
      <ProFormText name="icon" label="图标" placeholder="如：UserOutlined" />
      <Form.Item name="status" label="状态" valuePropName="checked">
        <Switch checkedChildren="正常" unCheckedChildren="禁用" />
      </Form.Item>
    </ModalForm>
  );
};

export default EditModal;
