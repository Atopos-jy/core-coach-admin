import { useModel } from '@umijs/max';
import { Checkbox, Form, Input, Modal, Switch } from 'antd';
import React, { useEffect } from 'react';

/**
 * 标签编辑弹窗
 *
 * - 弹窗开关、tagId 来自 useModel('tag')，无需 props 传递
 * - 颜色选项来自 useModel('tag')（全局配置）
 * - 功能权限选项来自 useModel('skill')（全局配置）
 * - 表单字段由 Form 内部管理，颜色预览用 Form.useWatch
 * - 完成编辑后通过 onSuccess 回调通知父组件刷新列表
 */
interface EditModalProps {
  onSuccess?: () => void;
}

const EditModal: React.FC<EditModalProps> = ({ onSuccess }) => {
  const tagModel = useModel('tag');
  const skillModel = useModel('skill');
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);

  const watchedColor = Form.useWatch('color', form);
  const watchedName = Form.useWatch('name', form);

  const {
    editModalVisible = false,
    selectedTagId = null,
    closeModal = () => {},
    fetchTagDetail = async () => ({}),
    addTag = async () => {},
    editTag = async () => {},
    colorOptions = [],
  } = tagModel ?? {};

  const { skillOptions = [] } = skillModel ?? {};

  const isEdit = selectedTagId !== null;

  // 打开时：编辑则回填，新建则重置
  useEffect(() => {
    if (!editModalVisible) {
      // 弹窗关闭时不做任何操作
      return;
    }

    if (isEdit && fetchTagDetail && selectedTagId) {
      // 编辑模式：获取详情并回填
      setLoading(true);
      fetchTagDetail(selectedTagId)
        .then((res: any) => {
          console.log('标签详情数据:', res); // 调试日志
          const formData = {
            name: res.name,
            code: res.code,
            color: res.color,
            features: res.features || [],
            status: res.status === 1,
          };
          console.log('表单回填数据:', formData); // 调试日志
          form.setFieldsValue(formData);
        })
        .catch((err) => {
          console.error('获取标签详情失败:', err);
        })
        .finally(() => setLoading(false));
    } else {
      // 新建模式：重置表单并设置默认值
      form.resetFields();
      form.setFieldsValue({
        status: true, // 默认启用
        features: [],
      });
    }
  }, [editModalVisible, selectedTagId, isEdit]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      const payload = { ...values, status: values.status ? 1 : 0 };

      if (isEdit) {
        await editTag({ id: selectedTagId!, ...payload });
      } else {
        await addTag(payload);
      }

      closeModal();
      // 编辑完成后调用回调函数刷新列表
      onSuccess?.();
    } catch {
      // validateFields 失败时不处理，antd 会自动显示校验信息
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
          label="标签标识"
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
          <div className="flex items-start gap-6">
            {/* 颜色选择区（选项来自 model） */}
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

            {/* 预览区 */}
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

        {/* 功能权限选项来自 skill model */}
        <Form.Item label="绑定小程序功能" name="features">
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
