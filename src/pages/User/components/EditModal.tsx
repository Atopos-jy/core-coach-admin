import { getCoachDetail, updateCoachInfo } from '@/services/user';
import { Form, Input, message, Modal, Select, Switch, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  userId: number | null;
  onCancel: () => void;
  onSuccess: () => void;
}

// 会员标签选项 - 使用更丰富的颜色配置
const MEMBER_TAGS = [
  { id: 1, name: '普通会员', color: '#1677ff', borderColor: '#1677ff' },
  { id: 2, name: 'VIP会员', color: '#ff7a45', borderColor: '#ff7a45' },
  { id: 3, name: 'SVIP会员', color: '#9254de', borderColor: '#9254de' },
  { id: 4, name: '体验会员', color: '#13c2c2', borderColor: '#13c2c2' },
  { id: 5, name: '黑金会员', color: '#faad14', borderColor: '#faad14' },
  { id: 6, name: '学生用户', color: '#52c41a', borderColor: '#52c41a' },
  { id: 7, name: '企业用户', color: '#1677ff', borderColor: '#1677ff' },
  { id: 8, name: '新注册用户', color: '#f759ab', borderColor: '#f759ab' },
  { id: 9, name: '活跃用户', color: '#2f54eb', borderColor: '#2f54eb' },
  { id: 10, name: '沉睡用户', color: '#8c8c8c', borderColor: '#8c8c8c' },
  { id: 11, name: '高价值用户', color: '#b37feb', borderColor: '#b37feb' },
  { id: 12, name: '潜力用户', color: '#ff9c6e', borderColor: '#ff9c6e' },
  { id: 13, name: '流失预警', color: '#ff4d4f', borderColor: '#ff4d4f' },
  { id: 14, name: '已流失用户', color: '#595959', borderColor: '#595959' },
];

// 最大登录设备数选项
const MAX_DEVICES_OPTIONS = [
  { label: '不限制 (0)', value: 0 },
  { label: '1台设备', value: 1 },
  { label: '2台设备', value: 2 },
  { label: '3台设备', value: 3 },
  { label: '5台设备', value: 5 },
  { label: '10台设备', value: 10 },
];

const EditModal: React.FC<EditModalProps> = ({
  visible,
  userId,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedTag, setSelectedTag] = useState<number | null>(null);

  const fetchUserDetail = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const res = await getCoachDetail(userId);
      form.setFieldsValue({
        tagId: res.tagId,
        nickname: res.nickname,
        phone: res.phone,
        status: res.status === 1,
        maxDevices: 0, // 默认不限制，需要从后端获取
      });
      // 回填用户已选标签
      setSelectedTag(res.tagId || null);
    } catch (error) {
      message.error('获取用户信息失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (visible && userId) {
      fetchUserDetail();
    } else {
      form.resetFields();
      setSelectedTag(null);
    }
  }, [visible, userId]);

  const handleSubmit = async () => {
    if (!userId) return;
    try {
      const values = await form.validateFields();
      setLoading(true);
      await updateCoachInfo({
        id: userId,
        ...values,
        tagId: selectedTag, // 提交选中的标签ID
        status: values.status ? 1 : 0,
      });
      message.success('保存成功');
      onSuccess();
    } catch (error) {
      message.error('保存失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="编辑用户"
      open={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      confirmLoading={loading}
      width={700}
      destroyOnClose
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        {/* 基础信息 */}
        <div className="mb-6">
          <h3 className="text-base font-semibold mb-4 text-gray-800">
            基础信息
          </h3>

          <Form.Item
            label={<span className="text-gray-700">昵称</span>}
            name="nickname"
            rules={[{ required: true, message: '请输入昵称' }]}
          >
            <Input placeholder="请输入昵称" size="large" />
          </Form.Item>

          <Form.Item
            label={<span className="text-gray-700">手机号</span>}
            name="phone"
            rules={[
              { required: true, message: '请输入手机号' },
              {
                pattern: /^1[3-9]\d{9}$/,
                message: '请输入正确的手机号',
              },
            ]}
          >
            <Input placeholder="请输入手机号" size="large" />
          </Form.Item>

          <Form.Item name="status" valuePropName="checked">
            <div className="flex items-center">
              <Switch
                checkedChildren="启用"
                unCheckedChildren="禁用"
                size="default"
              />
              <span className="ml-3 text-gray-500 text-sm">
                启用后用户可以正常登录使用
              </span>
            </div>
          </Form.Item>
        </div>

        {/* 会员标签 */}
        <div className="mb-6">
          <h3 className="text-base font-semibold mb-4 text-gray-800">
            会员标签
          </h3>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 8px' }}>
            {MEMBER_TAGS.map((tag) => {
              const isChecked = selectedTag === tag.id;
              return (
                <Tag.CheckableTag
                  key={tag.id}
                  checked={isChecked}
                  onChange={(checked) => {
                    if (checked) {
                      // 单选：只保留当前选中的
                      setSelectedTag(tag.id);
                    } else {
                      // 取消选中
                      setSelectedTag(null);
                    }
                  }}
                  style={{
                    borderColor: tag.borderColor,
                    color: isChecked ? '#fff' : tag.color,
                    backgroundColor: isChecked ? tag.color : '#fff',
                    padding: '4px 12px',
                    borderRadius: 4,
                    fontSize: 14,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {tag.name}
                </Tag.CheckableTag>
              );
            })}
          </div>
        </div>

        {/* 安全设置 */}
        <div>
          <h3 className="text-base font-semibold mb-4 text-gray-800">
            安全设置
          </h3>

          <Form.Item
            label={<span className="text-gray-700">最大手机登录设备数</span>}
            name="maxDevices"
            extra={
              <span className="text-gray-400 text-xs">
                0 = 不限制，超过数量将自动挤掉最早登录的设备
              </span>
            }
          >
            <Select
              placeholder="请选择设备数限制"
              size="large"
              options={MAX_DEVICES_OPTIONS}
            />
          </Form.Item>
        </div>
      </Form>
    </Modal>
  );
};

export default EditModal;
