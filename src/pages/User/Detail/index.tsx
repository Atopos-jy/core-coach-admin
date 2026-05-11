import { getCoachDetail } from '@/services/user';
import type { UserInfo } from '@/types';
import {
  CalendarOutlined,
  LockOutlined,
  LoginOutlined,
  PhoneOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { useNavigate, useParams } from '@umijs/max';
import { Avatar, Badge, Col, Row, Table, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

const CoachDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [coachInfo, setCoachInfo] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(false);

  // 格式化最大设备数显示
  const formatMaxDevices = (maxDevices?: number) => {
    if (!maxDevices || maxDevices === 0) return '不限制';
    return `${maxDevices}台设备`;
  };

  const fetchCoachDetail = async () => {
    setLoading(true);
    try {
      const res = await getCoachDetail(Number(id));
      setCoachInfo(res);
    } catch (error) {
      console.error('获取教练详情失败', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoachDetail();
  }, [id]);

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

  return (
    <PageContainer
      breadcrumb={{}}
      header={{
        title: '教练详情',
        onBack: () => navigate('/user'),
      }}
    >
      <ProCard loading={loading} title="个人资料">
        <Row gutter={[24, 24]}>
          {/* 左侧：头像、昵称、状态、标签 */}
          <Col xs={24} md={12} lg={10}>
            <div className="flex flex-row items-center py-6">
              {/* 头像 */}
              <Badge
                status={coachInfo?.status === 1 ? 'success' : 'default'}
                offset={[-10, 10]}
              >
                <Avatar
                  size={200}
                  src={coachInfo?.avatar}
                  icon={!coachInfo?.avatar && <UserOutlined />}
                  className="bg-gray-100 border-4 border-white shadow-md"
                />
              </Badge>

              <div>
                {/* 昵称 */}
                <h2 className="mt-5 ml-10 mb-3 text-2xl font-semibold text-gray-900">
                  {coachInfo?.nickname || '未设置昵称'}
                </h2>

                {/* 状态标签 */}
                <div className="mb-4 ml-10">
                  <Tag
                    color={coachInfo?.status === 1 ? 'success' : 'default'}
                    className="text-sm px-4 py-1 rounded"
                  >
                    {coachInfo?.status === 1 ? '启用' : '禁用'}
                  </Tag>
                  <Tag color="blue" className="text-sm px-4 py-1 rounded">
                    {coachInfo?.levelName || '未设置等级'}
                  </Tag>
                </div>
              </div>
            </div>
          </Col>

          {/* 右侧：详细信息 */}
          <Col xs={24} md={12} lg={14}>
            <div className="grid grid-cols-2 gap-x-12 gap-y-4 mt-10">
              {/* 邮箱 */}
              <div className="flex items-start">
                <PhoneOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">邮箱：</div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {coachInfo?.phone || '-'}
                  </div>
                </div>
              </div>

              {/* 最大手机登录限制 */}
              <div className="flex items-start">
                <LockOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">
                    最大手机登录限制：
                  </div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {formatMaxDevices(coachInfo?.maxDevices)}
                  </div>
                </div>
              </div>

              {/* 注册时间 */}
              <div className="flex items-start">
                <CalendarOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">注册时间：</div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {coachInfo?.registerTime || '-'}
                  </div>
                </div>
              </div>

              {/* 最后登录时间 */}
              <div className="flex items-start">
                <LoginOutlined
                  className="mr-2 text-base"
                  style={{ color: 'var(--primary-color)' }}
                />
                <div className="flex-1">
                  <div className="text-base text-gray-600">最后登录时间：</div>
                  <div
                    className="text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {coachInfo?.lastLoginTime || '-'}
                  </div>
                </div>
              </div>
            </div>
          </Col>
        </Row>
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
    </PageContainer>
  );
};

export default CoachDetail;
