import {
  getCenterProfile,
  updateCenterProfile,
  updateEmail as updateEmailApi,
  uploadAvatar,
} from '@/services/center';
import { forgotPassword } from '@/services/login';
import type { CenterProfile } from '@/types';
import { message } from 'antd';
import { useCallback, useEffect, useState } from 'react';

const useAdminModel = () => {
  const [adminInfo, setAdminInfo] = useState<CenterProfile>({
    id: 0,
    user_name: '',
    email: '',
    avatar_url: '',
    role_name: '',
  });
  const [loading, setLoading] = useState(false);

  const fetchAdminInfo = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCenterProfile();
      if (res) {
        setAdminInfo(res);
      }
    } catch (error) {
      console.error('获取管理员信息失败:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminInfo();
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

  const updateEmail = async (Captcha: string, NewEmail: string) => {
    try {
      const res = await updateEmailApi({ Captcha, NewEmail });
      if (res) {
        setAdminInfo((prev) => ({ ...prev, email: res.email }));
        message.success('邮箱修改成功');
      }
    } catch (error) {
      console.error('修改邮箱失败:', error);
    }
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

  return {
    adminInfo,
    loading,
    fetchAdminInfo,
    updateNickname,
    updateAvatar,
    updateEmail,
    updatePassword,
  };
};

export default useAdminModel;
