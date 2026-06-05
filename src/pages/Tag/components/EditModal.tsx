import type { CreateTagParams, EditTagParams } from '@/types/tag';
import { useAccess, useModel } from '@umijs/max';
import { Checkbox, Form, Input, Modal, Switch } from 'antd';
import React, { useEffect } from 'react';

interface EditModalProps {
  onSuccess?: () => void;
}

const EditModal: React.FC<EditModalProps> = ({ onSuccess }) => {
  const access = useAccess();
  const tagModel = useModel('tag');
  const skillModel = useModel('skill');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const watchedColor = Form.useWatch('color', form);
  const watchedName = Form.useWatch('tag_name', form);

  const {
    editModalVisible = false,
    selectedTag = null,
    closeModal = () => {},
    addTag = async () => {},
    modifyTag = async () => {},
    colorOptions = [],
  } = tagModel ?? {};

  const {
    skillOptions = [],
    fetchAllFlows,
    descToFlowIdMap,
  } = skillModel ?? {};

  const isEdit = selectedTag !== null;

  const hasFlowPermission = access.hasPermission('admin:flow:list');

  useEffect(() => {
    if (!editModalVisible) return;

    let cancelled = false;

    const init = async () => {
      if (hasFlowPermission) {
        await fetchAllFlows?.();
      }
      if (cancelled) return;

      if (isEdit && selectedTag) {
        const formValues: Record<string, any> = {
          tag_name: selectedTag.tag_name,
          code: selectedTag.code,
          color: selectedTag.color,
          status: selectedTag.status === 1,
        };
        if (hasFlowPermission) {
          formValues.perms = (selectedTag.perms || []).filter(Boolean);
        }
        form.setFieldsValue(formValues);
      } else {
        form.resetFields();
        form.setFieldsValue({
          status: true,
          ...(hasFlowPermission && { perms: [] }),
        });
      }
    };

    init();

    return () => {
      cancelled = true;
    };
  }, [editModalVisible, selectedTag, isEdit, hasFlowPermission]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const basePayload = {
        tag_name: values.tag_name,
        code: values.code,
        color: values.color,
        status: values.status ? 1 : 0,
      };

      // 只有有权限时才传递 perms
      let perms: string[] | undefined;
      if (hasFlowPermission && values.perms) {
        perms = descToFlowIdMap
          ? values.perms
              .map((desc: string) => descToFlowIdMap.get(desc))
              .filter(Boolean)
          : values.perms;
      }

      if (isEdit) {
        const payload: EditTagParams = { ...basePayload, perms };
        await modifyTag(selectedTag!.code, payload);
      } else {
        const payload: CreateTagParams = {
          ...basePayload,
          perms: perms || null,
        };
        await addTag(payload);
      }

      closeModal();
      onSuccess?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={isEdit ? '编辑标签' : '新建标签'}
      open={editModalVisible}
      onOk={handleSubmit}
      onCancel={closeModal}
      confirmLoading={loading}
      width={600}
      destroyOnClose
      okText="确定"
      cancelText="取消"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="标签名称"
          name="tag_name"
          rules={[{ required: true, message: '请输入标签名称' }]}
        >
          <Input placeholder="请输入标签名称" />
        </Form.Item>

        <Form.Item
          label="标签标识"
          name="code"
          rules={[
            { required: true, message: '请输入标签代码' },
            {
              pattern: /^[A-Z_]+$/,
              message: '标签代码只能包含大写字母和下划线',
            },
          ]}
        >
          <Input
            placeholder="请输入标签代码（如：core_coach）"
            disabled={isEdit}
          />
        </Form.Item>

        <Form.Item
          label="标签颜色"
          name="color"
          rules={[{ required: true, message: '请选择标签颜色' }]}
        >
          <div className="flex items-start gap-6">
            <div className="flex flex-wrap gap-3 flex-1">
              {colorOptions.map((color) => (
                <div
                  key={color.value}
                  onClick={() => form.setFieldsValue({ color: color.value })}
                  className="w-16 h-16 rounded-lg cursor-pointer transition-all flex items-center justify-center"
                  style={{
                    backgroundColor: color.value,
                    border:
                      watchedColor === color.value
                        ? '3px solid #000'
                        : '2px solid #eee',
                  }}
                  title={color.label}
                >
                  {watchedColor === color.value && (
                    <span className="text-white text-2xl font-bold">✓</span>
                  )}
                </div>
              ))}
            </div>

            {watchedColor && (
              <div className="flex-shrink-0 w-48 p-4 bg-gray-100 rounded-lg">
                <div className="text-xs mb-3 text-gray-600">预览效果</div>
                <div
                  className="inline-block px-5 py-2 text-white text-sm font-medium rounded-lg"
                  style={{ backgroundColor: watchedColor }}
                >
                  {watchedName || '标签名称'}
                </div>
              </div>
            )}
          </div>
        </Form.Item>

        {access.hasPermission('admin:flow:list') && (
          <Form.Item label="绑定小程序功能" name="perms">
            <Checkbox.Group className="w-full">
              <div className="grid grid-cols-4 gap-4">
                {skillOptions.map((option) => (
                  <Checkbox key={option.value} value={option.value}>
                    {option.label}
                  </Checkbox>
                ))}
              </div>
            </Checkbox.Group>
          </Form.Item>
        )}

        {access.hasPermission('admin:tag:status') && (
          <>
            <Form.Item label="状态" name="status" valuePropName="checked">
              <Switch
                checkedChildren="启用"
                unCheckedChildren="禁用"
                size="default"
              />
            </Form.Item>
            <div className="text-gray-500 text-sm -mt-4 mb-2">
              禁用后该标签将不可使用
            </div>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default EditModal;
