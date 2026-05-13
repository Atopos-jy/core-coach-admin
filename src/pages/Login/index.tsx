import { getCaptcha, login } from '@/services/auth';
import { LockOutlined, SafetyOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from '@umijs/max';
import { Button, Card, Form, Image, Input, Tabs, message } from 'antd';
import React, { useEffect, useState } from 'react';

interface AccountFormValues {
  username: string;
  password: string;
  captcha: string;
}

interface SmsFormValues {
  phone: string;
  smsCode: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [captchaImage, setCaptchaImage] = useState('');
  const [captchaId, setCaptchaId] = useState('');
  const [form] = Form.useForm<AccountFormValues>();
  const [smsForm] = Form.useForm<SmsFormValues>();
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCaptcha = async () => {
    try {
      const res = await getCaptcha();
      setCaptchaImage(res.image);
      setCaptchaId(res.captchaId);
    } catch (error) {
      console.error('获取验证码失败');
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleAccountLogin = async (values: AccountFormValues) => {
    setLoading(true);
    try {
      const res = await login({ ...values, captcha: captchaId });
      localStorage.setItem('token', res.token);
      localStorage.setItem('userInfo', JSON.stringify(res.userInfo));
      message.success('登录成功');
      navigate('/dashboard');
    } catch (error) {
      fetchCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleSmsLogin = async (values: SmsFormValues) => {
    setLoading(true);
    try {
      const res = await login({ ...values, captchaId } as any);
      localStorage.setItem('token', res.token);
      localStorage.setItem('userInfo', JSON.stringify(res.userInfo));
      message.success('登录成功');
      navigate('/dashboard');
    } catch (error) {
      fetchCaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleSendSms = () => {
    setCountdown(60);
    message.info('验证码已发送');
  };

  const tabItems = [
    {
      key: 'account',
      label: '账号密码登录',
      children: (
        <Form form={form} onFinish={handleAccountLogin} size="large">
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入账号' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="请输入账号" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="请输入密码"
            />
          </Form.Item>
          <Form.Item
            name="captcha"
            rules={[{ required: true, message: '请输入验证码' }]}
          >
            <div className="flex gap-3 items-center">
              <Input prefix={<SafetyOutlined />} placeholder="请输入验证码" />
              <Image
                src={captchaImage}
                className="w-[120px] h-10 cursor-pointer rounded"
                onClick={fetchCaptcha}
                preview={false}
              />
            </div>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              登录
            </Button>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: 'sms',
      label: '手机号验证码登录',
      children: (
        <Form form={smsForm} onFinish={handleSmsLogin} size="large">
          <Form.Item
            name="phone"
            rules={[{ required: true, message: '请输入手机号' }]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item
            name="smsCode"
            rules={[{ required: true, message: '请输入验证码' }]}
          >
            <div className="flex gap-3 items-center">
              <Input placeholder="请输入验证码" />
              <Button disabled={countdown > 0} onClick={handleSendSms}>
                {countdown > 0 ? `${countdown}s后重发` : '获取验证码'}
              </Button>
            </div>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              登录
            </Button>
          </Form.Item>
        </Form>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
      <div className="flex w-[900px] bg-white rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex-1 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] p-[60px_40px] flex flex-col justify-center text-white">
          <h1 className="text-3xl mb-4">运营后台管理系统</h1>
          <p className="text-base opacity-80">教练会员等级管理平台</p>
        </div>
        <div className="flex-1 p-10 flex items-center justify-center">
          <Card className="w-full max-w-[360px] border-none shadow-none">
            <h2 className="text-center mb-6 text-2xl text-[#333]">欢迎登录</h2>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={tabItems}
              centered
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
