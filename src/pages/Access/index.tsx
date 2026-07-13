import { PageContainer } from '@ant-design/pro-components';
import { Access, useAccess } from '@umijs/max';
import { Button } from 'antd';

const AccessPage: React.FC = () => {
  const access = useAccess();
  return (
    <PageContainer
      ghost
      header={{
        title: '权限示例',
      }}
    >
      <Access accessible={access.hasPermission('admin')}>
        <Button>只有拥有 admin 权限的用户才能看到这个按钮</Button>
      </Access>
    </PageContainer>
  );
};

export default AccessPage;
