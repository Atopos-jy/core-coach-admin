import { updatePassword, updateUserInfo } from '@/services/user';
import {
  ProForm,
  ProFormText,
  ProFormUploadDragger,
} from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Button, Card, message, Tabs } from 'antd';

const ProfilePage: React.FC = () => {
  const { initialState, setInitialState } = useModel('@@initialState');
  const userInfo = initialState?.currentUser;

  // 更新基本信息
  const handleUpdateInfo = async (values: any) => {
    try {
      await updateUserInfo(values);
      message.success('保存成功');
      // 更新全局状态
      setInitialState((s: any) => ({
        ...s,
        currentUser: { ...userInfo, ...values },
      }));
    } catch (error) {
      message.error('保存失败');
    }
  };

  // 修改密码
  const handleUpdatePassword = async (values: {
    oldPassword: string;
    newPassword: string;
  }) => {
    try {
      await updatePassword(values);
      message.success('密码修改成功，请重新登录');
      // 可选：退出登录
      localStorage.removeItem('token');
      window.location.href = '/login';
    } catch (error) {
      message.error('修改失败');
    }
  };

  const items = [
    {
      key: 'info',
      label: '基本信息',
      children: (
        <ProForm
          initialValues={{
            nickname: userInfo?.nickname,
            phone: userInfo?.phone,
            email: userInfo?.email,
            avatar: userInfo?.avatar
              ? [
                  {
                    uid: '-1',
                    name: 'avatar.png',
                    status: 'done',
                    url: userInfo.avatar,
                  },
                ]
              : [],
          }}
          onFinish={handleUpdateInfo}
          submitter={{
            render: () => (
              <Button type="primary" htmlType="submit">
                保存修改
              </Button>
            ),
          }}
        >
          <ProFormUploadDragger
            name="avatar"
            label="头像"
            fieldProps={{
              maxCount: 1,
              beforeUpload: () => false, // 自定义上传逻辑
            }}
          />
          <ProFormText name="nickname" label="昵称" placeholder="请输入昵称" />
          <ProFormText name="phone" label="手机号" placeholder="请输入手机号" />
          <ProFormText name="email" label="邮箱" placeholder="请输入邮箱" />
        </ProForm>
      ),
    },
    {
      key: 'password',
      label: '修改密码',
      children: (
        <ProForm
          onFinish={handleUpdatePassword}
          submitter={{
            render: () => (
              <Button type="primary" htmlType="submit">
                修改密码
              </Button>
            ),
          }}
        >
          <ProFormText.Password
            name="oldPassword"
            label="原密码"
            rules={[{ required: true, message: '请输入原密码' }]}
          />
          <ProFormText.Password
            name="newPassword"
            label="新密码"
            rules={[{ required: true, message: '请输入新密码' }]}
          />
          <ProFormText.Password
            name="confirmPassword"
            label="确认新密码"
            dependencies={['newPassword']}
            rules={[
              { required: true },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('两次输入的密码不一致'));
                },
              }),
            ]}
          />
        </ProForm>
      ),
    },
  ];

  return (
    <Card>
      <Tabs defaultActiveKey="info" items={items} />
    </Card>
  );
};

export default ProfilePage;
