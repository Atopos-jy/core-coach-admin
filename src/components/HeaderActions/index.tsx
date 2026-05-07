import {
  BellOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  GithubOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { Tooltip } from 'antd';
import React, { useState } from 'react';

const HeaderActions: React.FC = () => {
  const [fullscreen, setFullscreen] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setFullscreen(false);
      }
    }
  };

  return (
    <>
      <Tooltip key="github" title="GitHub">
        <GithubOutlined
          style={{ fontSize: 18, cursor: 'pointer', padding: '0 12px' }}
          onClick={() => window.open('https://github.com/Atopos')}
        />
      </Tooltip>
      <Tooltip key="help" title="帮助文档">
        <QuestionCircleOutlined
          style={{ fontSize: 18, cursor: 'pointer', padding: '0 12px' }}
        />
      </Tooltip>
      <Tooltip key="fullscreen" title={fullscreen ? '退出全屏' : '全屏'}>
        <div
          onClick={toggleFullscreen}
          style={{
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            cursor: 'pointer',
            padding: '0 12px',
          }}
        >
          {fullscreen ? (
            <FullscreenExitOutlined style={{ fontSize: 18 }} />
          ) : (
            <FullscreenOutlined style={{ fontSize: 18 }} />
          )}
        </div>
      </Tooltip>
      <Tooltip key="notification" title="通知">
        <div style={{ padding: '0 12px', cursor: 'pointer' }}>
          <BellOutlined style={{ fontSize: 18 }} />
        </div>
      </Tooltip>
    </>
  );
};

export default HeaderActions;
