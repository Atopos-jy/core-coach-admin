import type { DashboardStats, QuickAction } from '@/types';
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
import { useNavigate } from '@umijs/max';
import { Breadcrumb, Col, Row, Statistic, Timeline } from 'antd';
import React, { useState } from 'react';
import styles from './index.less';
const Dashboard: React.FC = () => {
  const [stats] = useState<DashboardStats>({
    totalCoaches: 1,
    levelDistribution: [{ name: '普通会员', value: 1 }],
    todayActive: 2,
    coachCountByStore: [],
  });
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
  return (
    <div>
      {/* 使用 className 替代 style */}
      <div className={styles.dashboardContainer}>
        <Breadcrumb items={[{ title: 'Home' }, { title: '数据看板' }]} />
      </div>

      {/* 使用 className 替代 style */}
      <div className={styles.welcomeSection}>
        <span>欢迎回来,admin</span>
        <br />
        <span>今天是 2026年5月</span>
      </div>

      <Row gutter={[16, 16]}>
        <Col span={6}>
          <ProCard>
            <Statistic
              title="教练总数"
              value={stats.totalCoaches}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1677ff' }}
            />
          </ProCard>
        </Col>
        <Col span={6}>
          <ProCard>
            <Statistic
              title="今日活跃教练"
              value={stats.todayActive}
              prefix={<ThunderboltOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </ProCard>
        </Col>
        <Col span={6}>
          <ProCard>
            <Statistic
              title="会员等级数"
              value={stats.levelDistribution.length}
              prefix={<CrownOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </ProCard>
        </Col>
        <Col span={6}>
          <ProCard>
            <Statistic
              title="新增用户"
              value={stats.levelDistribution.length}
              prefix={<UserAddOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </ProCard>
        </Col>
      </Row>

      {/* 第二行：左侧小卡片 + 右侧时间线 */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col span={12}>
          <ProCard>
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
                      valueStyle={{ color: '#888888', fontSize: '10px' }}
                    />
                  </ProCard>
                </Col>
              ))}
            </Row>
          </ProCard>
        </Col>

        <Col span={12}>
          <ProCard>
            <Timeline>
              <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
              <Timeline.Item>
                Solve initial network problems 2015-09-01
              </Timeline.Item>
              <Timeline.Item>Technical testing 2015-09-01</Timeline.Item>
              <Timeline.Item>
                Network problems being solved 2015-09-01
              </Timeline.Item>
            </Timeline>
          </ProCard>
        </Col>
      </Row>
    </div>
  );
};
export default Dashboard;
