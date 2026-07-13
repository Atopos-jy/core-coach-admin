import { history } from '@umijs/max';
import { Button, Result } from 'antd';
import React from 'react';

const ServerErrorPage: React.FC = () => {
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
        icon={<img src="/images/500.png" alt="500" style={{ width: 400 }} />}
        title="500"
        subTitle="抱歉，服务器出现了问题"
        extra={
          <Button type="primary" onClick={() => history.push('/dashboard')}>
            返回首页
          </Button>
        }
      />
    </div>
  );
};

export default ServerErrorPage;
