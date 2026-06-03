import TagSelector from '@/components/TagSelector';
import type { UserItem } from '@/types';
import { useAccess, useModel } from '@umijs/max';
import { Form, message, Modal, Select } from 'antd';
import React, { useEffect, useState } from 'react';

interface EditModalProps {
  visible: boolean;
  userRecord: UserItem | null;
  onCancel: () => void;
  onSuccess: () => void;
}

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
  userRecord,
  onCancel,
  onSuccess,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedTag, setSelectedTag] = useState<number | null>(null);
  const { tagList, fetchTagList } = useModel('tag');
  const { updateUserInfo } = useModel('user');
  const access = useAccess();
  const hasTagListPermission = access.hasPermission('admin:tag:list');

  useEffect(() => {
    if (visible && hasTagListPermission) {
      fetchTagList({ current: 1, pageSize: 100 });
    }
  }, [visible, hasTagListPermission]);

  useEffect(() => {
    if (visible && userRecord) {
      form.setFieldsValue({
        max_login_count: userRecord.max_login_count || 0,
      });
      setSelectedTag(userRecord.tag_id || null);
    } else {
      form.resetFields();
      setSelectedTag(null);
    }
  }, [visible, userRecord]);

  const handleSubmit = async () => {
    if (!userRecord) return;
    const values = await form.validateFields();
    setLoading(true);
    try {
      await updateUserInfo(userRecord.id, {
        tag_id: selectedTag || 0,
        max_login_count: values.max_login_count,
      });
      message.success('保存成功');
      onSuccess();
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
        {hasTagListPermission && (
          <div className="mb-6">
            <h3 className="text-base font-semibold mb-4 text-gray-800">
              会员标签
            </h3>
            <TagSelector
              tagList={tagList}
              value={selectedTag}
              onChange={setSelectedTag}
              allowClear={true}
              onlyEnabled={true}
            />
          </div>
        )}

        <div>
          <h3 className="text-base font-semibold mb-4 text-gray-800">
            安全设置
          </h3>
          <Form.Item
            label={<span className="text-gray-700">最大手机登录设备数</span>}
            name="max_login_count"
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
