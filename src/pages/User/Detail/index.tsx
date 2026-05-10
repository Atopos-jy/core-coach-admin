import { getCoachDetail, updateCoachInfo } from '@/services/user';
import type { UserInfo } from '@/types';
import { SaveOutlined } from '@ant-design/icons';
import {
  PageContainer,
  ProCard,
  ProDescriptions,
} from '@ant-design/pro-components';
import { useNavigate, useParams } from '@umijs/max';
import { Button, Form, Input, message, Space, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

const CoachDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [coachInfo, setCoachInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [form] = Form.useForm();

  const fetchCoachDetail = async () => {
    setLoading(true);
    try {
      const res = await getCoachDetail(Number(id));
      setCoachInfo(res);
      form.setFieldsValue(res);
    } catch (error) {
      console.error('获取教练详情失败', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoachDetail();
  }, [id]);

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      await updateCoachInfo({ id: Number(id), ...values });
      message.success('保存成功');
      setEditMode(false);
      fetchCoachDetail();
    } catch (error) {
      console.error('保存失败', error);
    }
  };

  const levelHistoryData = [
    {
      key: '1',
      time: '2024-01-15 10:30:00',
      from: '免费',
      to: '一级会员',
      operator: 'admin',
    },
    {
      key: '2',
      time: '2024-02-20 14:20:00',
      from: '一级会员',
      to: '二级会员',
      operator: 'admin',
    },
  ];

  const usageStats = [
    { key: '1', type: '问答次数', value: 128, limit: 100 },
    { key: '2', type: '游戏创作次数', value: 15, limit: 10 },
    { key: '3', type: '视频分析次数', value: 8, limit: 20 },
    { key: '4', type: '教案生成次数', value: 5, limit: 15 },
  ];

  return (
    <PageContainer
      breadcrumbRender={() => null}
      header={{
        title: '教练详情',
        onBack: () => navigate('/user/list'),
      }}
    >
      <ProCard loading={loading}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <h3>个人资料</h3>
          {!editMode ? (
            <Button icon={<SaveOutlined />} onClick={() => setEditMode(true)}>
              编辑
            </Button>
          ) : (
            <Space>
              <Button onClick={() => setEditMode(false)}>取消</Button>
              <Button
                type="primary"
                icon={<SaveOutlined />}
                onClick={handleSave}
              >
                保存
              </Button>
            </Space>
          )}
        </div>
        <Form form={form}>
          <ProDescriptions column={2}>
            <ProDescriptions.Item label="昵称">
              {editMode ? (
                <Form.Item name="nickname" noStyle>
                  <Input />
                </Form.Item>
              ) : (
                coachInfo?.nickname
              )}
            </ProDescriptions.Item>

            <ProDescriptions.Item label="手机号">
              {editMode ? (
                <Form.Item name="phone" noStyle>
                  <Input />
                </Form.Item>
              ) : (
                coachInfo?.phone
              )}
            </ProDescriptions.Item>

            <ProDescriptions.Item label="所属门店">
              {coachInfo?.storeName}
            </ProDescriptions.Item>

            <ProDescriptions.Item label="会员等级">
              <Tag color="blue">{coachInfo?.levelName}</Tag>
            </ProDescriptions.Item>

            <ProDescriptions.Item label="注册时间">
              {coachInfo?.registerTime}
            </ProDescriptions.Item>

            <ProDescriptions.Item label="最后登录">
              {coachInfo?.lastLoginTime}
            </ProDescriptions.Item>
          </ProDescriptions>
        </Form>
      </ProCard>

      <ProCard title="会员等级变更历史" style={{ marginTop: 16 }}>
        <Table
          dataSource={levelHistoryData}
          columns={[
            { title: '操作时间', dataIndex: 'time' },
            { title: '操作人', dataIndex: 'operator' },
            {
              title: '变更详情',
              render: (_, record) => (
                <span>
                  {record.from} <Tag color="red">→</Tag> {record.to}
                </span>
              ),
            },
          ]}
          pagination={false}
        />
      </ProCard>

      <ProCard title="使用统计" style={{ marginTop: 16 }}>
        <Table
          dataSource={usageStats}
          columns={[
            { title: '类型', dataIndex: 'type' },
            { title: '已用次数', dataIndex: 'value' },
            {
              title: '次数上限',
              dataIndex: 'limit',
              render: (value) => (value === -1 ? '无限' : value),
            },
          ]}
          pagination={false}
        />
      </ProCard>
    </PageContainer>
  );
};

export default CoachDetail;
