import { ProSkeleton } from '@ant-design/pro-components';
import { useAccess } from '@umijs/max';
import React from 'react';

interface PermissionSkeletonProps {
  /** 需要检查的权限key */
  permission: string;
  /** 有权限时展示的内容 */
  children: React.ReactNode;
  /** 骨架屏类型 */
  type?: 'descriptions' | 'result' | 'list';
  /** 无权限时的提示文本 */
  tip?: string;
}

const PermissionSkeleton: React.FC<PermissionSkeletonProps> = ({
  permission,
  children,
  type = 'descriptions',
  tip = '暂无权限访问该内容',
}) => {
  const access = useAccess();

  if (!access.hasPermission(permission)) {
    return (
      <div style={{ background: '#fafafa', padding: 24, borderRadius: 8 }}>
        <ProSkeleton type={type} />
        <div style={{ textAlign: 'center', marginTop: 16, color: '#999' }}>
          {tip}
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default PermissionSkeleton;
