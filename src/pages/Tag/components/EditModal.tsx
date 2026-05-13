import { useModel } from '@umijs/max';
import { Checkbox, Form, Input, Modal, Switch } from 'antd';
import React, { useEffect } from 'react';

/**
 * 标签编辑弹窗
 *
 * - 弹窗开关、tagId 来自 useModel('tag')，无需 props 传递
 * - 颜色选项、功能权限选项来自 useModel('tag')（全局配置）
 * - 表单字段由 Form 内部管理，颜色预览用 Form.useWatch
 */
const EditModal: React.FC = () => {
  const tagModel = useModel('tag');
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
    featureOptions = [],
  } = tagModel ?? {};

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
          <div
            style={{ display: 'flex', alignItems: 'flex-start', gap: '24px' }}
          >
            {/* 颜色选择区（选项来自 model） */}
            <div
              style={{
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
                flex: 1,
              }}
            >
              {colorOptions.map((color) => (
                <div
                  key={color.value}
                  onClick={() => form.setFieldsValue({ color: color.value })}
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '12px',
                    backgroundColor: color.value,
                    cursor: 'pointer',
                    border:
                      watchedColor === color.value
                        ? '3px solid #000'
                        : '2px solid #eee',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}
                  title={color.label}
                >
                  {watchedColor === color.value && (
                    <span
                      style={{
                        color: '#fff',
                        fontSize: '24px',
                        fontWeight: 'bold',
                      }}
                    >
                      ✓
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* 预览区 */}
            {watchedColor && (
              <div
                style={{
                  flexShrink: 0,
                  width: '200px',
                  padding: '16px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '8px',
                }}
              >
                <div
                  style={{
                    fontSize: '12px',
                    marginBottom: '12px',
                    color: '#666',
                  }}
                >
                  预览效果
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '8px 20px',
                    backgroundColor: watchedColor,
                    color: '#fff',
                    fontSize: '14px',
                    fontWeight: 500,
                    borderRadius: '8px',
                  }}
                >
                  {watchedName || '标签名称'}
                </div>
              </div>
            )}
          </div>
        </Form.Item>

        {/* 功能权限选项来自 model */}
        <Form.Item label="绑定小程序功能" name="features">
          <Checkbox.Group style={{ width: '100%' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '16px',
              }}
            >
              {featureOptions.map((option) => (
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
