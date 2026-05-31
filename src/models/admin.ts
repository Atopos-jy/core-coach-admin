import {
  updateCenterProfile,
  updateEmail as updateEmailApi,
  uploadAvatar,
} from '@/services/center';
import { forgotPassword, getUserInfo } from '@/services/login';
import type { AuthInfoResponse } from '@/types';
import { isLoggedIn } from '@/utils/auth';
import { message } from 'antd';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface AdminInfo {
  id: number;
  user_name: string;
  account: string;
  email: string;
  avatar_url: string;
  role_id: number;
  role_name: string;
  permissions: string[];
}

const useAdminModel = () => {
  const [adminInfo, setAdminInfo] = useState<AdminInfo>({
    id: 0,
    user_name: '',
    account: '',
    email: '',
    avatar_url: '',
    role_id: 0,
    role_name: '',
    permissions: [],
  });
  const [loading, setLoading] = useState(false);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const sseRef = useRef<EventSource | null>(null);

  const fetchAdminInfo = useCallback(async () => {
    setLoading(true);
    try {
      const res = (await getUserInfo()) as AuthInfoResponse;
      if (res) {
        setAdminInfo({
          id: res.user_id,
          user_name: res.username,
          account: res.account,
          email: res.email,
          avatar_url: res.avatar_url,
          role_id: res.role_id,
          role_name: res.role_name,
          permissions: res.permissions,
        });
      }
    } catch (error: any) {
      if (error?.message !== 'AUTH_REDIRECT') {
        console.error('获取管理员信息失败:', error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isLoggedIn()) {
      fetchAdminInfo();
    }
  }, [fetchAdminInfo]);

  // 监听登录事件（同一标签页内切换账号时触发重新获取用户信息）
  useEffect(() => {
    const handleLogin = () => {
      if (isLoggedIn()) {
        fetchAdminInfo();
      }
    };
    window.addEventListener('auth:login', handleLogin);
    return () => window.removeEventListener('auth:login', handleLogin);
  }, [fetchAdminInfo]);

  const updateNickname = async (user_name: string) => {
    try {
      const res = await updateCenterProfile({ user_name });
      if (res) {
        setAdminInfo((prev) => ({ ...prev, user_name: res.user_name }));
        message.success('昵称修改成功');
      }
    } catch (error) {
      console.error('修改昵称失败:', error);
    }
  };

  const updateAvatar = async (file: File) => {
    try {
      const res = await uploadAvatar(file);
      if (res) {
        setAdminInfo((prev) => ({ ...prev, avatar_url: res.avatar_url }));
        message.success('头像修改成功');
      }
    } catch (error) {
      console.error('修改头像失败:', error);
    }
  };

  const updateEmail = async (cur_password: string, new_email: string) => {
    try {
      const res = await updateEmailApi({ cur_password, new_email });
      if (res) {
        setPendingEmail(new_email);
        message.success(res.message || '已发送确认邮件到新邮箱，请到邮箱确认');

        // 关闭旧连接
        sseRef.current?.close();

        // 建立 SSE 连接等待邮箱确认
        const apiPrefix = process.env.API_PREFIX || '/api/v1';
        const sse = new EventSource(
          `${apiPrefix}/ack/center/email/sse?operation_id=${res.operation_id}`,
        );
        sseRef.current = sse;

        sse.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.status === 'success' && data.done) {
              setAdminInfo((prev) => ({
                ...prev,
                email: data.email || new_email,
              }));
              setPendingEmail(null);
              message.success('邮箱修改成功');
              sse.close();
            } else if (data.status === 'error') {
              setPendingEmail(null);
              message.error(data.message || '邮箱修改失败');
              sse.close();
            }
          } catch {
            // 心跳或其他非 JSON 数据，忽略
          }
        };

        sse.onerror = () => {
          setPendingEmail(null);
          sse.close();
        };

        return res.operation_id;
      }
    } catch (error) {
      console.error('修改邮箱失败:', error);
    }
    return null;
  };

  const updatePassword = async (
    email: string,
    captcha: string,
    new_password: string,
  ) => {
    try {
      await forgotPassword({ email, captcha, new_password });
      message.success('密码修改成功');
    } catch (error) {
      console.error('修改密码失败:', error);
    }
  };

  // 组件卸载时清理 SSE 连接
  useEffect(() => {
    return () => {
      sseRef.current?.close();
    };
  }, []);

  return {
    adminInfo,
    loading,
    pendingEmail,
    fetchAdminInfo,
    updateNickname,
    updateAvatar,
    updateEmail,
    updatePassword,
  };
};

export default useAdminModel;
