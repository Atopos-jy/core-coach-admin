import { history } from '@umijs/max';
import { Button, Result } from 'antd';
import React from 'react';

const ForbiddenPage: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
      }}
    >
      <Result
        icon={<img src="/images/403.png" alt="403" style={{ width: 400 }} />}
        title="403"
        subTitle="抱歉，您没有权限访问此页面"
        extra={
          <Button type="primary" onClick={() => history.push('/dashboard')}>
            返回首页
          </Button>
        }
      />
    </div>
  );
};

export default ForbiddenPage;
