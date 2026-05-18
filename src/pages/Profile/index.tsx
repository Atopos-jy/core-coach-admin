import {
  BellOutlined,
  CameraOutlined,
  EditOutlined,
  LockOutlined,
  MailOutlined,
  SafetyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Divider,
  Empty,
  List,
  message,
  Row,
  Space,
  Typography,
} from 'antd';
import React, { useState } from 'react';
import EmailModal from './components/EmailModal';
import NicknameModal from './components/NicknameModal';
import PasswordModal from './components/PasswordModal';

const { Title, Text } = Typography;

// 模拟用户数据
const mockUser = {
  id: 1,
  username: 'admin',
  nickname: '张三',
  avatar: '',
  email: 'zhangsan@company.com',
  role: 'super' as const,
  realName: '张三',
  phone: '13800138000',
  lastLoginTime: '2024-05-31 14:22',
  lastLoginIp: '192.168.1.100',
  createTime: '2023-01-15 10:00:00',
  status: 1,
};

// 模拟消息通知数据
const mockNotifications = [
  {
    id: 2,
    type: 'security',
    title: '安全提醒',
    content: '您在 2024-05-31 14:22 修改了登录密码',
    time: '1小时前',
    read: false,
    icon: <SafetyOutlined style={{ fontSize: 24, color: '#faad14' }} />,
    bgColor: '#fffbe6',
  },
  {
    id: 4,
    type: 'security',
    title: '登录异常提醒',
    content: '检测到您的账号在新设备登录：Windows 10 - Chrome',
    time: '昨天 22:18',
    read: true,
    icon: <LockOutlined style={{ fontSize: 24, color: '#52c41a' }} />,
    bgColor: '#f6ffed',
  },
];

const ProfilePage: React.FC = () => {
  const [userInfo, setUserInfo] = useState(mockUser);
  const [notifications, setNotifications] = useState(mockNotifications);

  // 弹窗状态
  const [nicknameModalVisible, setNicknameModalVisible] = useState(false);
  const [emailModalVisible, setEmailModalVisible] = useState(false);
  const [passwordModalVisible, setPasswordModalVisible] = useState(false);

  // 标记全部已读
  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    message.success('已标记全部为已读');
  };

  // 清空所有消息
  const handleClearAll = () => {
    setNotifications([]);
    message.success('已清空所有消息');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <PageContainer ghost>
      <Row gutter={[24, 24]}>
        {/* 左侧：个人信息 */}
        <Col xs={24} lg={10}>
          <Card
            title={
              <Space>
                <UserOutlined />
                <span>个人信息</span>
              </Space>
            }
            bordered={false}
          >
            {/* 头像区域 */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <Badge
                count={
                  <CameraOutlined
                    style={{
                      fontSize: 16,
                      color: '#fff',
                      background: '#1890ff',
                      borderRadius: '50%',
                      padding: 8,
                      cursor: 'pointer',
                    }}
                  />
                }
                offset={[-10, 90]}
              >
                <Avatar
                  size={100}
                  src={userInfo.avatar}
                  icon={<UserOutlined />}
                  style={{ border: '4px solid #f0f0f0' }}
                />
              </Badge>
              {/* 昵称显示与修改图标 */}
              <div style={{ marginTop: 16, marginBottom: 4 }}>
                <Space align="center" size="small">
                  <Title level={4} style={{ margin: 0 }}>
                    {userInfo.nickname}
                  </Title>
                  <EditOutlined
                    style={{
                      fontSize: 16,
                      cursor: 'pointer',
                      color: '#1890ff',
                      marginLeft: 8,
                    }}
                    onClick={() => setNicknameModalVisible(true)}
                  />
                </Space>
              </div>
              <Text type="secondary">
                {userInfo.role === 'super' ? '超级管理员' : '普通管理员'}
              </Text>
            </div>

            <Divider />

            {/* 安全设置 */}
            <div>
              <Title level={5}>
                <Space>
                  <SafetyOutlined />
                  <span>安全设置</span>
                </Space>
              </Title>

              <div style={{ marginTop: 16 }}>
                <Row
                  justify="space-between"
                  align="middle"
                  style={{ marginBottom: 16 }}
                >
                  <Col>
                    <div>
                      <Text strong>邮箱</Text>
                    </div>
                    <div>
                      <Space>
                        <MailOutlined />
                        <Text type="secondary">{userInfo.email}</Text>
                        <LockOutlined style={{ color: '#52c41a' }} />
                      </Space>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        邮箱用于重置、找回密码、安全验证及提醒
                      </Text>
                    </div>
                  </Col>
                  <Col>
                    <Button
                      type="link"
                      onClick={() => setEmailModalVisible(true)}
                    >
                      修改邮箱
                    </Button>
                  </Col>
                </Row>

                <Row justify="space-between" align="middle">
                  <Col>
                    <div>
                      <Text strong>密码</Text>
                    </div>
                    <div>
                      <Space>
                        <LockOutlined />
                        <Text type="secondary">••••••••••••••••</Text>
                      </Space>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        为了您的账号安全，建议定期修改密码
                      </Text>
                    </div>
                  </Col>
                  <Col>
                    <Button
                      type="link"
                      onClick={() => setPasswordModalVisible(true)}
                    >
                      修改密码
                    </Button>
                  </Col>
                </Row>
              </div>
            </div>
          </Card>
        </Col>

        {/* 右侧：消息通知 */}
        <Col xs={24} lg={14}>
          <Card
            title={
              <Space>
                <BellOutlined />
                <span>消息通知</span>
                {unreadCount > 0 && (
                  <Badge count={unreadCount} style={{ marginLeft: 8 }} />
                )}
              </Space>
            }
            extra={
              <Space>
                <Button type="link" size="small" onClick={handleMarkAllRead}>
                  全部已读
                </Button>
                <Button
                  type="link"
                  size="small"
                  danger
                  onClick={handleClearAll}
                >
                  清空所有消息
                </Button>
              </Space>
            }
            bordered={false}
          >
            {notifications.length === 0 ? (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="暂无消息"
                style={{ padding: '60px 0' }}
              >
                <Text type="secondary">您当前没有任何消息通知</Text>
              </Empty>
            ) : (
              <List
                itemLayout="horizontal"
                dataSource={notifications}
                renderItem={(item) => (
                  <List.Item
                    style={{
                      padding: '16px',
                      background: item.read ? '#fff' : '#fafafa',
                      borderRadius: 8,
                      marginBottom: 12,
                      border: '1px solid #f0f0f0',
                    }}
                  >
                    <List.Item.Meta
                      avatar={
                        <div
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            background: item.bgColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {item.icon}
                        </div>
                      }
                      title={
                        <Space>
                          <Text strong>{item.title}</Text>
                          {!item.read && (
                            <Badge status="error" style={{ marginLeft: 8 }} />
                          )}
                        </Space>
                      }
                      description={
                        <div>
                          <Text type="secondary">{item.content}</Text>
                        </div>
                      }
                    />
                    <div style={{ textAlign: 'right' }}>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {item.time}
                      </Text>
                      {!item.read && (
                        <div style={{ marginTop: 8 }}>
                          <Badge status="processing" />
                        </div>
                      )}
                    </div>
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>
      </Row>

      {/* 修改昵称弹窗 */}
      <NicknameModal
        visible={nicknameModalVisible}
        currentNickname={userInfo.nickname}
        onCancel={() => setNicknameModalVisible(false)}
        onSuccess={(newNickname) => {
          setUserInfo((prev) => ({ ...prev, nickname: newNickname }));
          setNicknameModalVisible(false);
        }}
      />

      {/* 修改邮箱弹窗 */}
      <EmailModal
        visible={emailModalVisible}
        currentEmail={userInfo.email}
        onCancel={() => setEmailModalVisible(false)}
        onSuccess={(newEmail) => {
          setUserInfo((prev) => ({ ...prev, email: newEmail }));
          setEmailModalVisible(false);
        }}
      />

      {/* 修改密码弹窗 */}
      <PasswordModal
        visible={passwordModalVisible}
        currentEmail={userInfo.email}
        onCancel={() => setPasswordModalVisible(false)}
        onSuccess={() => setPasswordModalVisible(false)}
      />
    </PageContainer>
  );
};

export default ProfilePage;
