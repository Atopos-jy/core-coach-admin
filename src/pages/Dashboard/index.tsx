import { getDashboardStats, getDashboardTimeline } from '@/services/dashboard';
import type { DashboardStats, TimelineItem } from '@/types';
import {
  CrownOutlined,
  ThunderboltOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer, ProCard } from '@ant-design/pro-components';
import { useModel, useNavigate } from '@umijs/max';
import { Button, Col, Row, Statistic, Timeline } from 'antd';
import React, { useEffect, useState } from 'react';
import Quick from './components/Quick';
//导入图表
import bgIcon1 from './icons/icon-1.svg';
import bgIcon2 from './icons/icon-2.svg';
import bgIcon3 from './icons/icon-3.svg';
import bgIcon4 from './icons/icon-4.svg';
const Dashboard: React.FC = () => {
  //获取数据
  const [safeStats, setSafeStats] = useState<DashboardStats>({
    totalCoaches: 0,
    levelDistribution: [],
    todayActive: 0,
    coachCountByStore: [],
  });

  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;

  const fetchDashboardStats = async () => {
    try {
      const res = await getDashboardStats();
      setSafeStats(res);
    } catch (error) {
      console.log('获取数据失败', error);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  // ✅ 获取时间线数据
  const [safeTimeline, setSafeTimeline] = useState<TimelineItem[]>([]);
  const fetchDashboardTimeline = async () => {
    try {
      const res = await getDashboardTimeline();
      setSafeTimeline(res);
    } catch (error) {
      console.log('获取数据失败', error);
    }
  };

  useEffect(() => {
    fetchDashboardTimeline();
  }, []);
  const navigate = useNavigate();
  // 获取现在的时间
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  const formattedDate = now.toLocaleDateString('zh-CN', options);
  return (
    <PageContainer breadcrumbRender={() => null}>
      <div className="flex flex-col gap-4">
        <ProCard
          style={{
            position: 'relative',
            backgroundImage: `url(${bgIcon1})`,
            backgroundRepeat: 'no-repeat',
            borderRadius: '8px',
            backgroundPosition: 'right -20px bottom -20px',
            backgroundSize: '50px 80px',
            backgroundColor: 'rgb(230, 247, 255)',
          }}
        >
          <div>
            <span>
              欢迎回来 {currentUser?.username || currentUser?.nickname}
              ！！！今天是：{formattedDate}
            </span>
          </div>
        </ProCard>

        {/* 第一行卡片 */}
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon1})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #5fbaeb',
              }}
              hoverable
            >
              <Statistic
                title="教练总数"
                value={safeStats.totalCoaches}
                prefix={<UserOutlined />}
                styles={{
                  title: {
                    color: 'var(--text-primary)', // 使用全局 CSS 变量
                    fontSize: '14px',
                  },
                  content: {
                    color: '#5fbaeb',
                  },
                }}
              />
            </ProCard>
          </Col>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon2})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #66f16f',
              }}
              hoverable
            >
              <Statistic
                title="今日活跃教练"
                value={safeStats.todayActive}
                prefix={<ThunderboltOutlined />}
                styles={{
                  title: {
                    color: 'var(--text-primary)', // 使用全局 CSS 变量
                    fontSize: '14px',
                  },
                  content: {
                    color: '#66f16f',
                  },
                }}
              />
            </ProCard>
          </Col>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon3})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #d37a70',
              }}
              hoverable
            >
              <Statistic
                title="享有会员总数"
                value={safeStats.levelDistribution.length}
                prefix={<CrownOutlined />}
                styles={{
                  title: {
                    color: 'var(--text-primary)', // 使用全局 CSS 变量
                    fontSize: '14px',
                  },
                  content: {
                    color: '#d37a70',
                  },
                }}
              />
            </ProCard>
          </Col>
          <Col span={6}>
            <ProCard
              style={{
                position: 'relative',
                backgroundImage: `url(${bgIcon4})`,
                backgroundRepeat: 'no-repeat',
                borderRadius: '8px',
                backgroundPosition: 'right -20px bottom -20px',
                backgroundSize: '50px 80px',
                border: '2px solid #e9be69',
              }}
              hoverable
            >
              <Statistic
                title="新增用户"
                value={safeStats.levelDistribution.length}
                prefix={<UserAddOutlined />}
                styles={{
                  title: {
                    color: 'var(--text-primary)', // 使用全局 CSS 变量
                    fontSize: '14px',
                  },
                  content: {
                    color: '#e9be69',
                  },
                }}
              />
            </ProCard>
          </Col>
        </Row>

        {/* 第二行：左侧小卡片 + 右侧时间线 */}
        <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
          <Col span={12}>
            <Quick />
          </Col>
          <Col span={12}>
            <ProCard
              title={
                <div className="flex items-center justify-between w-full">
                  <span>最新动态</span>
                  <Button
                    type="link"
                    size="small"
                    onClick={() => navigate('/Log')}
                  >
                    查看更多 →
                  </Button>
                </div>
              }
            >
              <Timeline
                items={safeTimeline.map((item) => ({
                  children: (
                    <div>
                      <div>
                        <img src="" alt={item.avatar} title="头像" />
                      </div>
                      <div>
                        <div className="flex justify-between w-full mb-1">
                          <span>{item.username}</span>
                          <span>{item.event}</span>
                          <span>{item.time}</span>
                          <span>{item.state}</span>
                        </div>
                      </div>
                    </div>
                  ),
                  color: 'red',
                }))}
              />
            </ProCard>
          </Col>
        </Row>
      </div>
    </PageContainer>
  );
};

export default Dashboard;
