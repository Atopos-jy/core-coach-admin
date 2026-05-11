import { getDashboardStats, getDashboardTimeline } from '@/services/dashboard';
import type { DashboardStats, TimelineItem } from '@/types/dashboard';
import {
  CrownOutlined,
  ThunderboltOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';

// ✅ 保留 feat/csh-dashboard 的导入
import { ProCard } from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Breadcrumb, Button, Col, Row, Statistic, Timeline } from 'antd';
import React, { useEffect, useState } from 'react';
import Quick from './components/Quick';
import bgIcon1 from './icons/icon-1.svg';
import bgIcon2 from './icons/icon-2.svg';
import bgIcon3 from './icons/icon-3.svg';
import bgIcon4 from './icons/icon-4.svg';

const Dashboard: React.FC = () => {
  const [safeStats, setSafeStats] = useState<DashboardStats>({
    totalCoaches: 0,
    levelDistribution: [],
    todayActive: 0,
    coachCountByStore: [],
  });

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

  return (
    <div>
      {/* 面包屑 */}
      <Breadcrumb items={[{ title: 'Home' }, { title: '数据看板' }]} />

      {/* 欢迎语 */}
      <div style={{ margin: '16px 0' }}>
        <span>欢迎回来, admin</span>
        <br />
        <span>今天是 2026年5月</span>
      </div>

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
            }}
          >
            <Statistic
              title="教练总数"
              value={safeStats.totalCoaches}
              prefix={<UserOutlined />}
              styles={{
                content: {
                  color: '#a7d7f1',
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
            }}
          >
            <Statistic
              title="今日活跃教练"
              value={safeStats.todayActive}
              prefix={<ThunderboltOutlined />}
              styles={{
                content: {
                  color: '#93e499',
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
            }}
          >
            <Statistic
              title="会员等级数"
              value={safeStats.levelDistribution.length}
              prefix={<CrownOutlined />}
              styles={{
                content: {
                  color: '#d79992',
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
            }}
          >
            <Statistic
              title="新增用户"
              value={safeStats.levelDistribution.length}
              prefix={<UserAddOutlined />}
              styles={{
                content: {
                  color: '#eedfc0',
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
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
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
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        width: '100%',
                      }}
                    >
                      <span>{item.event}</span>
                      <span style={{ color: '#888888', fontSize: '12px' }}>
                        {item.time}
                      </span>
                    </div>
                    <div>操作结果：{item.state}</div>
                  </div>
                ),
                color: 'red',
              }))}
            />
          </ProCard>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
