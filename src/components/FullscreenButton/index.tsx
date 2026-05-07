// src/components/FullscreenButton/index.tsx
import { FullscreenExitOutlined, FullscreenOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import { useState } from 'react';

const FullscreenButton: React.FC = () => {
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
    <Tooltip title={fullscreen ? '退出全屏' : '全屏'}>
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
  );
};

export default FullscreenButton;
