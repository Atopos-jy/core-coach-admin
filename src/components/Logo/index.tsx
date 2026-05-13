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
      className={`
        flex items-center h-12 overflow-hidden transition-all duration-200
        ${collapsed ? 'justify-center px-0' : 'justify-start px-4 gap-3'}
      `}
    >
      {/* Logo 图标 */}
      <img
        src={themeLogo}
        alt="logo"
        className="w-8 h-8 flex-shrink-0 object-contain"
      />

      {/* Logo 文字 */}
      {!collapsed && (
        <div className="flex flex-col justify-center leading-tight overflow-hidden">
          <div className="text-xl font-bold text-white italic tracking-wide whitespace-nowrap">
            核心力量
          </div>
          <div className="text-[11px] text-white/70 tracking-wider whitespace-nowrap">
            少儿跑酷 | CORE STRENGTH
          </div>
        </div>
      )}
    </div>
  );
}
