import themeLogo from '@/assets/images/theme.png';
import { useEffect, useState } from 'react';

export default function Logo() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const sider = document.querySelector('.ant-layout-sider');
      setCollapsed(
        sider?.classList.contains('ant-layout-sider-collapsed') || false,
      );
    });

    const setupObserver = () => {
      const sider = document.querySelector('.ant-layout-sider');
      if (sider) {
        observer.observe(sider, {
          attributes: true,
          attributeFilter: ['class'],
        });
        setCollapsed(sider.classList.contains('ant-layout-sider-collapsed'));
        return true;
      }
      return false;
    };

    // 侧边栏可能尚未挂载，延迟重试
    if (!setupObserver()) {
      const timer = setTimeout(setupObserver, 100);
      return () => {
        clearTimeout(timer);
        observer.disconnect();
      };
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`
        flex items-center h-13 overflow-hidden transition-all duration-200
        ${collapsed ? 'justify-center' : 'justify-start gap-3'}
      `}
    >
      {/* Logo 图标 */}
      <img
        src={themeLogo}
        alt="logo"
        className="w-12 h-12 flex-shrink-0 object-contain"
      />

      {/* Logo 文字 */}
      {!collapsed && (
        <div className="flex flex-col justify-center leading-tight flex-1">
          <div className="text-xl font-bold text-white italic tracking-wide truncate">
            核心力量
          </div>
          <div className="text-[10px] text-white/70 tracking-wider truncate">
            少儿跑酷 | CORE STRENGTH
          </div>
        </div>
      )}
    </div>
  );
}
