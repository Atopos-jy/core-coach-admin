# 权限同步指南

**最后更新**: 2026 年 6 月 5 日  
**状态**: 使用指南

---

## 概述

权限同步机制用于处理**多标签页场景下的权限同步**。当用户在标签页 A 登出或更新权限时，标签页 B 能够实时感知并做出相应响应。

---

## 核心原理

### 工作流程

```
标签页 A（用户操作）        标签页 B（自动同步）
        ↓                        ↓
   用户登出                  监听 storage 事件
        ↓                        ↓
 清空 localStorage      ←→  触发 permission sync
        ↓                        ↓
 触发 storage 事件      重定向到登录页 ✅
```

### 技术原理

- **监听方式**: `window.addEventListener('storage', ...)`
- **监听目标**: `localStorage` 中的 `userInfo` 字段
- **事件类型**:
  - `update`: 权限已更新
  - `logout`: 用户已登出（权限被清空）
  - `login`: 用户已登入（权限被设置）

---

## 自动同步（推荐）

### 1. 应用启动时自动初始化

在 `src/app.tsx` 中已自动初始化权限同步监听：

```typescript
// app.tsx 已包含以下代码
useEffect(() => {
  permissionSync.setupSync();

  const unsubscribe = permissionSync.onSync((event) => {
    if (event === 'logout') {
      // 用户在其他标签页登出
      history.push('/login');
      window.location.reload();
    }
  });

  return () => unsubscribe();
}, []);
```

**效果**: 任何标签页登出，其他标签页会自动跳转到登录页。

---

## 手动同步

### 场景：某个操作后主动刷新权限

当用户完成权限相关操作后，可以手动触发权限同步：

```typescript
import { usePermissionSyncTrigger } from '@/hooks/usePermissionSync';

const MyComponent = () => {
  const { triggerPermissionSync } = usePermissionSyncTrigger();

  const handlePermissionUpdate = async () => {
    // 更新权限
    await updatePermissionAPI();

    // 手动触发同步，通知其他标签页
    triggerPermissionSync('update');
  };

  return <button onClick={handlePermissionUpdate}>更新权限</button>;
};
```

---

## Hook 使用示例

### usePermissionSync - 监听权限变化

```typescript
import { usePermissionSync } from '@/hooks/usePermissionSync';

const MyPage = () => {
  // 监听权限变化
  usePermissionSync((event) => {
    if (event === 'logout') {
      console.log('用户在其他标签页登出了');
      // 处理登出逻辑
    } else if (event === 'update') {
      console.log('权限已更新');
      // 处理权限更新逻辑
    }
  });

  return <div>页面内容</div>;
};
```

### usePermissionSyncTrigger - 手动触发同步

```typescript
import { usePermissionSyncTrigger } from '@/hooks/usePermissionSync';

const AdminPanel = () => {
  const { triggerPermissionSync } = usePermissionSyncTrigger();

  const handleRoleChange = async () => {
    // 修改用户角色
    await changeUserRoleAPI();

    // 通知所有标签页权限已更新
    triggerPermissionSync('update');
  };

  return <button onClick={handleRoleChange}>修改角色</button>;
};
```

---

## 完整流程示例

### 场景：用户在标签页 A 登出，标签页 B 自动跳转到登录页

#### 步骤 1: 标签页 A - 用户登出

```typescript
// 页面 A：src/pages/Login/index.tsx
const handleLogout = async () => {
  // 调用后端登出接口
  await logoutAPI();

  // 清空本地存储
  removeUserInfo();
  removeTokens();

  // ← 触发 storage 事件，其他标签页会收到通知
  // localStorage 变化 → 标签页 B 的 storage 事件监听器被触发
};
```

#### 步骤 2: 标签页 B - 自动感知并响应

```typescript
// app.tsx 中已配置
useEffect(() => {
  permissionSync.setupSync();

  const unsubscribe = permissionSync.onSync((event) => {
    if (event === 'logout') {
      // 自动跳转到登录页
      history.push('/login');
      window.location.reload();
    }
  });

  return () => unsubscribe();
}, []);
```

**结果**: 标签页 B 自动跳转到登录页 ✅

---

## 常见场景

### 场景 1: 权限更新后刷新列表

```typescript
import { usePermissionSync } from '@/hooks/usePermissionSync';
import { useRef } from 'react';

const UserList = () => {
  const tableRef = useRef<ActionType>(null);

  usePermissionSync((event) => {
    if (event === 'update') {
      // 权限更新，刷新表格
      tableRef.current?.reload();
    }
  });

  return <ProTable actionRef={tableRef} />;
};
```

### 场景 2: 多个标签页同时操作权限

```typescript
// 标签页 A: 修改用户角色
const handleRoleUpdate = async () => {
  await updateRoleAPI();
  triggerPermissionSync('update'); // ← 通知所有标签页
};

// 标签页 B: 自动感知
usePermissionSync((event) => {
  if (event === 'update') {
    // 刷新菜单或权限
    window.location.reload();
  }
});
```

### 场景 3: 跨标签页的管理员操作

```typescript
// 管理员在标签页 A 禁用某个用户
const handleDisableUser = async (userId: number) => {
  await disableUserAPI(userId);
  triggerPermissionSync('update');
};

// 如果该用户正在标签页 B，会自动检测到权限变化
usePermissionSync((event) => {
  if (event === 'update') {
    const currentUser = getUserInfo();
    if (!currentUser) {
      // 当前用户被禁用，重定向到登录页
      history.push('/login');
    }
  }
});
```

---

## 注意事项

### 1. 性能考虑

- 避免在 `onSync` 回调中进行大量计算
- 使用 `triggerSync()` 时要考虑频率，不要过于频繁

```typescript
// ❌ 错误：频繁触发
for (let i = 0; i < 100; i++) {
  triggerPermissionSync('update');
}

// ✅ 正确：在必要的时候触发一次
triggerPermissionSync('update');
```

### 2. 错误处理

权限同步工具内部已处理错误，不会因为一个回调失败而影响其他回调：

```typescript
// 即使 callback1 出错，callback2 仍会执行
permissionSync.onSync(() => {
  throw new Error('Oops');
});
permissionSync.onSync(() => {
  console.log('This will still run');
});
```

### 3. 内存泄漏防止

使用 Hook 时，取消监听会自动处理：

```typescript
// Hook 内部自动处理卸载时的清理
usePermissionSync((event) => {
  // ...
}); // ← 组件卸载时自动取消监听
```

---

## 相关文件

| 文件                          | 说明                   |
| ----------------------------- | ---------------------- |
| `src/utils/permissionSync.ts` | 权限同步核心工具       |
| `src/hooks/usePermissionSync.ts` | 权限同步 Hook       |
| `src/app.tsx`                 | 应用启动时的同步初始化 |

---

## 总结

| 功能 | 说明 | 使用场景 |
|------|------|--------|
| 自动同步 | 应用启动时自动初始化 | 用户登出时自动重定向 |
| 手动触发 | `usePermissionSyncTrigger()` | 权限更新后通知其他标签页 |
| Hook 监听 | `usePermissionSync()` | 在组件中响应权限变化 |
