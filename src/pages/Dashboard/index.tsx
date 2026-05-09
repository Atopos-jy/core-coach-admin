import { getDashboardStats, getDashboardTimeline } from '@/services/dashboard';
import type {
  DashboardStats,
  QuickAction,
  TimelineItem,
} from '@/types/dashboard';
import {
  CrownOutlined,
  DownloadOutlined,
  FolderOpenOutlined,
  SettingOutlined,
  ThunderboltOutlined,
  UploadOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { ProCard } from '@ant-design/pro-components';
import { useNavigate, useRequest } from '@umijs/max';
import { Breadcrumb, Col, Row, Statistic, Timeline } from 'antd';
import React, { useState } from 'react';
import bgIcon1 from './components/icons/icon-1.svg';
import bgIcon2 from './components/icons/icon-2.svg';
import bgIcon3 from './components/icons/icon-3.svg';
import bgIcon4 from './components/icons/icon-4.svg';
const Dashboard: React.FC = () => {
  // ✅ 使用 useRequest 获取数据
  const { data: stats, loading } = useRequest(getDashboardStats);
  // ✅ 容错处理：如果数据还没回来，使用默认空值，防止页面报错
  const safeStats: DashboardStats = (stats || {
    totalCoaches: 0,
    levelDistribution: [],
    todayActive: 0,
    coachCountByStore: [],
  }) as DashboardStats;

  // ✅ 获取数据
  const { data: timeline } = useRequest(getDashboardTimeline);
  // 容错处理：如果数据还没回来或为空，使用空数组
  const safeTimeline: TimelineItem[] = (timeline || []) as TimelineItem[];

  // 调试：输出时间线数据
  console.log('【时间线数据】', safeTimeline);

  // src/pages/Dashboard/index.tsx
  const [quick] = useState<QuickAction[]>([
    {
      icon: <UserOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '新增教练',
      value: '添加新的教练账号',
      path: '/user',
    },
    {
      icon: <UserAddOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '会员总数',
      value: '添加新的会员信息',
      path: '/tag',
    },
    {
      icon: <UploadOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '升级会员',
      value: '提升会员等级',
      path: '/game',
    },
    {
      icon: (
        <FolderOpenOutlined style={{ fontSize: '40px', color: '#faad14' }} />
      ),
      title: '动作管理',
      value: '管理动作库',
      path: '/action',
    },
    {
      icon: <DownloadOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '数据导入',
      value: '导出各类运营数据',
      path: '/lesson',
    },
    {
      icon: <SettingOutlined style={{ fontSize: '40px', color: '#faad14' }} />,
      title: '系统设置',
      value: '系统设置',
      path: '/settings',
    },
  ]);
  const navigate = useNavigate();
  // 4. 定义点击处理函数
  const handleCardClick = (path?: string) => {
    if (path) {
      navigate(path);
    }
  };

  // 可选：加载状态展示
  if (loading) {
    return <div style={{ padding: 20 }}>数据加载中...</div>;
  }
  return (
    <div>
      {/* 使用 className 替代 style */}
      <div>
        <Breadcrumb items={[{ title: 'Home' }, { title: '数据看板' }]} />
      </div>

      <div>
        <span>欢迎回来,admin</span>
        <br />
        <span>今天是 2026年5月</span>
      </div>

      <Row gutter={[16, 16]}>
        <Col span={6}>
          <ProCard
            style={{
              position: 'relative',
              // 使用 base64 SVG 作为背景图标，放在右下角
              backgroundImage: `url(${bgIcon1})`,
              backgroundRepeat: 'no-repeat',
              borderRadius: '8px',
              backgroundPosition: 'right -20px bottom -20px', // 向右下各偏移一点，确保完整显示
              backgroundSize: '50px 80px', // 稍微放大一点，根据实际效果调整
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
              // 使用 base64 SVG 作为背景图标，放在右下角
              backgroundImage: `url(${bgIcon2})`,
              backgroundRepeat: 'no-repeat',
              borderRadius: '8px',
              backgroundPosition: 'right -20px bottom -20px', // 向右下各偏移一点，确保完整显示
              backgroundSize: '50px 80px', // 稍微放大一点，根据实际效果调整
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
              // 使用 base64 SVG 作为背景图标，放在右下角
              backgroundImage: `url(${bgIcon3})`,
              backgroundRepeat: 'no-repeat',
              borderRadius: '8px',
              backgroundPosition: 'right -20px bottom -20px', // 向右下各偏移一点，确保完整显示
              backgroundSize: '50px 80px', // 稍微放大一点，根据实际效果调整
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
              // 使用 base64 SVG 作为背景图标，放在右下角
              backgroundImage: `url(${bgIcon4})`,
              backgroundRepeat: 'no-repeat',
              borderRadius: '8px',
              backgroundPosition: 'right -20px bottom -20px',
              backgroundSize: '50px 80px', // 稍微放大一点，根据实际效果调整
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
          <ProCard>
            <h3>快捷入口</h3>
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
              {quick.map((item, index) => (
                <Col span={12} key={index}>
                  <ProCard
                    style={{
                      height: '90px',
                      border: '1px solid #dfb910',
                      cursor: 'pointer',
                    }}
                    hoverable // 可选：增加悬停效果
                    onClick={() => handleCardClick(item.path)}
                  >
                    <Statistic
                      title={item.title}
                      value={item.value}
                      prefix={item.icon}
                      styles={{
                        content: {
                          color: '#eedfc0',
                          fontSize: '10px',
                        },
                      }}
                    />
                  </ProCard>
                </Col>
              ))}
            </Row>
          </ProCard>
        </Col>
        <Col span={12}>
          <ProCard title="最新动态">
            {' '}
            {/* 建议添加标题 */}
            <Timeline
              items={safeTimeline.map((item) => ({
                // 自定义内容
                children: (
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
                ),
                // 可以根据需要设置其他属性，比如 color
                color: 'blue',
              }))}
            />
          </ProCard>
        </Col>
      </Row>
    </div>
  );
};
export default Dashboard;
