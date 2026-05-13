import { getSystemConfig, updateSystemConfig } from '@/services/admin';
import { SaveOutlined } from '@ant-design/icons';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { Button, Form, InputNumber, message, Switch } from 'antd';
import React, { useEffect, useState } from 'react';

const SecuritySettings: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const fetchConfig = async () => {
    setLoading(true);
    try {
      const res = await getSystemConfig();
      form.setFieldsValue(res.security || {});
    } catch (error) {
      console.error('获取配置失败', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await updateSystemConfig({ security: values });
      message.success('安全设置保存成功');
    } catch (error) {
      console.error('保存失败', error);
    }
  };

  return (
    <PageContainer breadcrumbRender={() => null}>
      <ProCard title="安全设置" loading={loading}>
        <Form form={form} layout="vertical" style={{ maxWidth: 600 }}>
          <Form.Item
            name="enableCaptcha"
            label="登录验证"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item name="minPasswordLength" label="密码最小长度">
            <InputNumber min={6} max={20} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="requireUppercase"
            label="要求大写字母"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item
            name="requireNumber"
            label="要求数字"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item
            name="requireSpecialChar"
            label="要求特殊字符"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item name="loginMaxAttempts" label="登录最大尝试次数">
            <InputNumber min={1} max={10} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="lockoutDuration" label="锁定时间（分钟）">
            <InputNumber min={1} max={60} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSubmit}
            >
              保存设置
            </Button>
          </Form.Item>
        </Form>
      </ProCard>
    </PageContainer>
  );
};

export default SecuritySettings;
