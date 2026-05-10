import themeLogo from '@/assets/images/theme.png';
import { useEffect, useState } from 'react';

export default function Logo() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    // 监听侧边栏折叠状态
    const observer = new MutationObserver(() => {
      const sider = document.querySelector('.ant-layout-sider');
      setCollapsed(
        sider?.classList.contains('ant-layout-sider-collapsed') || false,
      );
    });

    const sider = document.querySelector('.ant-layout-sider');
    if (sider) {
      observer.observe(sider, { attributes: true, attributeFilter: ['class'] });
      setCollapsed(sider.classList.contains('ant-layout-sider-collapsed'));
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        width: '100%',
        height: 48,
        overflow: 'hidden',
      }}
    >
      <img
        src={themeLogo}
        alt="logo"
        style={{
          height: collapsed ? 32 : 40,
          width: collapsed ? 32 : 'auto',
          maxWidth: collapsed ? 32 : '100%',
          objectFit: 'cover',
          objectPosition: 'left center',
          display: 'block',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />
    </div>
  );
}
