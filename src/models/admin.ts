import type { AdminInfo } from '@/types';
import { message } from 'antd';
import { useState } from 'react';

const mockAdmin: AdminInfo = {
  id: 1,
  username: 'admin',
  nickname: '张三',
  realName: '张三',
  avatar: '',
  email: 'zhangsan@company.com',
  role: 'super',
  lastLoginTime: '2024-05-31 14:22',
  lastLoginIp: '192.168.1.100',
  createTime: '2023-01-15 10:00:00',
  status: 1,
};

const useAdminModel = () => {
  const [adminInfo, setAdminInfo] = useState<AdminInfo>(mockAdmin);

  const updateNickname = (nickname: string) => {
    setAdminInfo((prev) => ({ ...prev, nickname }));
    message.success('昵称修改成功');
  };

  const updateEmail = (email: string) => {
    setAdminInfo((prev) => ({ ...prev, email }));
    message.success('邮箱修改成功');
  };

  const updatePassword = () => {
    message.success('密码修改成功');
  };

  return {
    adminInfo,
    updateNickname,
    updateEmail,
    updatePassword,
  };
};

export default useAdminModel;
