import { getSystemConfig, updateSystemConfig } from '@/services/admin';
import { getLevelList } from '@/services/level';
import type { LevelInfo } from '@/types';
import { SaveOutlined } from '@ant-design/icons';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { Button, Form, Input, InputNumber, message, Select } from 'antd';
import React, { useEffect, useState } from 'react';

const SystemConfig: React.FC = () => {
  const [form] = Form.useForm();
  const [levelList, setLevelList] = useState<LevelInfo[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchConfig = async () => {
    setLoading(true);
    try {
      const res = await getSystemConfig();
      form.setFieldsValue(res);
    } catch (error) {
      console.error('获取配置失败', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLevelList = async () => {
    try {
      const res = await getLevelList();
      setLevelList(res);
    } catch (error) {
      console.error('获取等级列表失败', error);
    }
  };

  useEffect(() => {
    fetchConfig();
    fetchLevelList();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      await updateSystemConfig(values);
      message.success('配置保存成功，即时生效');
    } catch (error) {
      console.error('保存失败', error);
    }
  };

  return (
    <PageContainer breadcrumbRender={() => null}>
      <ProCard title="通用配置" loading={loading}>
        <Form form={form} layout="vertical" style={{ maxWidth: 600 }}>
          <Form.Item
            name="defaultLevelId"
            label="默认等级"
            rules={[{ required: true }]}
          >
            <Select
              options={levelList.map((item) => ({
                label: item.name,
                value: item.id,
              }))}
              placeholder="新注册教练自动获得的等级"
            />
          </Form.Item>
          <Form.Item name="exportFileName" label="导出文件命名规则">
            <Input placeholder="如：教练列表_{date}" />
          </Form.Item>
          <Form.Item
            name="logRetentionDays"
            label="日志保留天数"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} max={365} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSubmit}
            >
              保存配置
            </Button>
          </Form.Item>
        </Form>
      </ProCard>
    </PageContainer>
  );
};

export default SystemConfig;
