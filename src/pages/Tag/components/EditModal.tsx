import { createTag, getTagDetail, updateTag } from '@/services/tag';
import { Form, Input, message, Modal, Select, Switch } from 'antd';
import React, { useEffect } from 'react';

interface EditModalProps {
  visible: boolean;
  tagId: number | null;
  onCancel: () => void;
  onSuccess: () => void;
}

// 颜色选项
const COLOR_OPTIONS = [
  { label: '橙色', value: '#ff7a45' },
  { label: '蓝色', value: '#1677ff' },
  { label: '绿色', value: '#52c41a' },
  { label: '紫色', value: '#9254de' },
  { label: '青色', value: '#13c2c2' },
  { label: '金色', value: '#faad14' },
  { label: '红色', value: '#ff4d4f' },
  { label: '灰色', value: '#8c8c8c' },
];

// 功能选项
const FEATURE_OPTIONS = [
  { label: '查看动作库', value: '查看动作库' },
  { label: '查看教案', value: '查看教案' },
  { label: '教案导', value: '教案导' },
  { label: '会员中心', value: '会员中心' },
  { label: '个人中心', value: '个人中心' },
  { label: '查看游戏', value: '查看游戏' },
  { label: '视频学习', value: '视频学习' },
  { label: '课程预约', value: '课程预约' },
  { label: '校案导', value: '校案导' },
  { label: '视频学习', value: '视频学习' },
];

const EditModal: React.FC<EditModalProps> = ({
  visible,
  tagId,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  const isEdit = tagId !== null;

  const fetchTagDetail = async () => {
    if (!tagId) return;
    setLoading(true);
    try {
      const res = await getTagDetail(tagId);
      form.setFieldsValue({
        name: res.name,
        code: res.code,
        color: res.color,
        features: res.features || [],
        status: res.status === 1,
      });
    } catch (error) {
      message.error('获取标签信息失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible && isEdit) {
      fetchTagDetail();
    } else if (visible) {
      form.resetFields();
    }
  }, [visible, tagId]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      if (isEdit) {
        await updateTag({
          id: tagId,
          ...values,
          status: values.status ? 1 : 0,
        });
        message.success('更新成功');
      } else {
        await createTag({
          ...values,
          status: values.status ? 1 : 0,
        });
        message.success('创建成功');
      }

      onSuccess();
    } catch (error) {
      message.error(isEdit ? '更新失败' : '创建失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={isEdit ? '编辑标签' : '新建标签'}
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      confirmLoading={loading}
      width={500}
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="标签名称"
          name="name"
          rules={[{ required: true, message: '请输入标签名称' }]}
        >
          <Input placeholder="请输入标签名称" />
        </Form.Item>

        <Form.Item
          label="标签代码"
          name="code"
          rules={[
            { required: true, message: '请输入标签代码' },
            {
              pattern: /^[a-z_]+$/,
              message: '标签代码只能包含小写字母和下划线',
            },
          ]}
        >
          <Input placeholder="请输入标签代码（如：core_coach）" />
        </Form.Item>

        <Form.Item
          label="标签颜色"
          name="color"
          rules={[{ required: true, message: '请选择标签颜色' }]}
        >
          <Select
            placeholder="请选择标签颜色"
            options={COLOR_OPTIONS}
            optionLabelProp="label"
          >
            {COLOR_OPTIONS.map((option) => (
              <Select.Option key={option.value} value={option.value}>
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: option.value }}
                  />
                  {option.label}
                </div>
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="绑定小程序功能" name="features">
          <Select
            mode="multiple"
            placeholder="请选择绑定的功能"
            options={FEATURE_OPTIONS}
            maxTagCount="responsive"
          />
        </Form.Item>

        <Form.Item label="状态" name="status" valuePropName="checked">
          <div className="flex items-center">
            <Switch
              checkedChildren="启用"
              unCheckedChildren="禁用"
              size="default"
            />
            <span className="ml-3 text-gray-500 text-sm">
              禁用后该标签将不可使用
            </span>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditModal;
