import { updateUserInfo } from '@/services/user';
import {
  BellOutlined,
  CameraOutlined,
  EditOutlined,
  LockOutlined,
  MailOutlined,
  SafetyOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { ProForm, ProFormRadio, ProFormText } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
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

const { Title, Text } = Typography;

// 模拟消息通知数据
const mockNotifications = [
  {
    id: 1,
    type: 'system',
    title: '系统通知',
    content: '系统将于 2024-06-01 02:00 - 04:00 进行维护升级...',
    time: '5分钟前',
    read: false,
    icon: <BellOutlined style={{ fontSize: 24, color: '#1890ff' }} />,
    bgColor: '#e6f7ff',
  },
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
    id: 3,
    type: 'admin',
    title: '管理员通知',
    content: '请各部门同事在本周五前提交工作汇报',
    time: '3小时前',
    read: true,
    icon: <UserOutlined style={{ fontSize: 24, color: '#722ed1' }} />,
    bgColor: '#f9f0ff',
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
  {
    id: 5,
    type: 'system',
    title: '系统通知',
    content: '新版本已发布，请及时更新以获得更好的体验',
    time: '昨天 16:45',
    read: true,
    icon: <BellOutlined style={{ fontSize: 24, color: '#ff7a45' }} />,
    bgColor: '#fff2e8',
  },
];

const ProfilePage: React.FC = () => {
  const { initialState, setInitialState } = useModel('@@initialState');
  const userInfo = initialState?.currentUser;
  const [editMode, setEditMode] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);

  // 更新基本信息
  const handleUpdateInfo = async (values: any) => {
    try {
      await updateUserInfo(values);
      message.success('保存成功');
      setEditMode(false);
      // 更新全局状态
      setInitialState((s: any) => ({
        ...s,
        currentUser: { ...userInfo, ...values },
      }));
    } catch (error) {
      message.error('保存失败');
    }
  };

  // 修改邮箱
  const handleUpdateEmail = () => {
    message.info('修改邮箱功能');
  };

  // 修改密码
  const handleUpdatePassword = () => {
    message.info('修改密码功能');
  };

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
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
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
                  src={userInfo?.avatar}
                  icon={<UserOutlined />}
                  style={{ border: '4px solid #f0f0f0' }}
                />
              </Badge>
              <div style={{ marginTop: 16 }}>
                <Button type="link" size="small">
                  更换头像
                </Button>
              </div>
              <Title level={4} style={{ marginTop: 16, marginBottom: 4 }}>
                {userInfo?.nickname || '张三'}
              </Title>
              <Text type="secondary">系统管理员</Text>
            </div>

            <Divider />

            {/* 基本信息表单 */}
            <ProForm
              layout="horizontal"
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 18 }}
              initialValues={{
                username: userInfo?.username || 'zhangsan_admin',
                nickname: userInfo?.nickname || '张三',
                gender: 'male',
              }}
              onFinish={handleUpdateInfo}
              submitter={false}
            >
              <ProFormText
                name="username"
                label="用户名"
                disabled
                fieldProps={{
                  suffix: editMode ? <EditOutlined /> : null,
                }}
              />
              <ProFormText
                name="nickname"
                label="昵称"
                disabled={!editMode}
                fieldProps={{
                  suffix: editMode ? <EditOutlined /> : null,
                }}
              />
              <ProFormRadio.Group
                name="gender"
                label="性别"
                disabled={!editMode}
                options={[
                  { label: '男', value: 'male' },
                  { label: '女', value: 'female' },
                  { label: '保密', value: 'secret' },
                ]}
              />
            </ProForm>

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
                        <Text type="secondary">zhangsan@company.com</Text>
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
                    <Button type="link" onClick={handleUpdateEmail}>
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
                    <Button type="link" onClick={handleUpdatePassword}>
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
    </div>
  );
};

export default ProfilePage;
