# 编码规范

## 目录规范

```
src/
├── config/        # 配置文件（请求配置、主题配置）
├── components/    # 公共组件（可复用）
├── constants/     # 常量定义
├── models/        # 全局状态（Umi Model）
├── pages/         # 页面组件
├── services/      # API 接口封装
├── types/         # TypeScript 类型定义
├── utils/         # 工具函数
├── access.ts      # 权限配置
├── app.ts         # 运行时配置
└── global.css     # 全局样式
```

## 命名规范

| 类型           | 规范       | 示例                        |
| -------------- | ---------- | --------------------------- |
| 文件夹（页面） | 大驼峰     | `User/List`                 |
| 文件夹（组件） | 大驼峰     | `Guide`                     |
| 文件           | 小驼峰     | `index.tsx`, `request.ts`   |
| 组件           | 大驼峰     | `UserList`, `CoachDetail`   |
| 变量           | 小驼峰     | `userInfo`, `levelList`     |
| 常量           | 大写下划线 | `API_BASE_URL`, `TOKEN_KEY` |
| 类型/接口      | 大驼峰     | `UserInfo`, `ApiResponse`   |
| 枚举           | 大驼峰     | `UserStatus`, `LogLevel`    |

## 路由规范

```ts
// .umirc.ts
{
  path: '/user',
  name: '教练管理',      // 必须：菜单显示名称
  icon: 'TeamOutlined',  // 必须：菜单图标
  component: './User',   // 必须：组件路径
  hideInMenu: false,     // 可选：是否隐藏菜单
  access: 'canAdmin',    // 可选：权限控制
}
```

**要求：**

- 全部在 `.umirc.ts` 配置
- 必须带 `name` 和 `icon`
- 隐藏页面加 `hideInMenu: true`
- 需要权限控制加 `access`

## API 调用规范

```tsx
// ❌ 错误：页面直接调用
const res = await axios.get('/api/users');

// ❌ 错误：使用 fetch
const res = await fetch('/api/users');

// ✅ 正确：通过 services 层
import { getUserList } from '@/services';

const { data, loading } = useRequest(() => getUserList(params));
```

**封装位置：**

- API 方法定义：`src/services/*.ts`
- HTTP 方法封装：`src/utils/http.ts`
- Axios 实例：`src/utils/request.ts`

## 组件规范

```tsx
// ✅ 标准组件结构
import React from 'react';
import type { ActionType, ProColumns } from '@ant-design/pro-components';

interface UserListProps {
  /** 列表数据 */
  dataSource: UserInfo[];
  /** 加载状态 */
  loading?: boolean;
}

/**
 * 用户列表组件
 */
const UserList: React.FC<UserListProps> = ({ dataSource, loading }) => {
  return (
    // 使用 Tailwind 类名
    <div className="p-4 bg-white rounded-lg">
      {/* 使用 Ant Design 组件 */}
      <Table dataSource={dataSource} loading={loading} />
    </div>
  );
};

export default UserList;
```

**要求：**

- 使用函数组件 + TypeScript
- Props 必须有类型定义
- 组件必须有 JSDoc 注释
- 单文件代码不超过 300 行
- 默认导出组件

## 样式规范

```tsx
// ✅ 简单样式 - Tailwind
<div className="flex gap-4 p-6 bg-white rounded-lg">

// ✅ 复杂样式 - CSS Modules
import styles from './index.module.css';
<div className={styles.complexLayout}>

// ❌ 禁止使用 Less
// import './index.less';
```

**样式优先级：**

1. Tailwind 类名（优先）
2. CSS Modules（复杂样式）
3. Ant Design 内置样式

## 类型规范

```ts
// ✅ 使用类型导入
import type { UserInfo, ApiResponse } from '@/types';

// ✅ 明确定义返回类型
function getUser(id: number): Promise<UserInfo> {
  return http.get(`/user/${id}`);
}

// ❌ 禁止使用 any
const data: any = {}; // 错误！

// ✅ 使用 unknown 或具体类型
const data: unknown = {};
const user: UserInfo = {};

// ✅ 使用联合类型替代枚举
type Status = 'active' | 'inactive' | 'pending';

// ✅ 接口命名以 I 开头或无前缀
interface UserInfo {
  id: number;
  name: string;
}
```

## Git 提交规范

```
feat: 新增功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构代码
test: 测试相关
chore: 构建/工具链更新
```

**示例：**

```
feat: 新增教练列表导出功能
fix: 修复登录验证码过期问题
docs: 更新 README 安装说明
refactor: 重构 HTTP 请求封装
```

## 错误处理规范

```tsx
// ✅ 使用统一错误处理
import { handleError } from '@/utils';

try {
  const res = await getUserList();
} catch (error) {
  handleError(error);
}

// ✅ 业务错误单独处理
try {
  const res = await login(values);
  message.success('登录成功');
} catch (error) {
  // 错误已在 request.ts 中统一处理
  // 这里只需要处理特殊逻辑
  refreshCaptcha();
}
```

## 代码行数限制

| 文件类型     | 最大行数 |
| ------------ | -------- |
| 页面组件     | 300 行   |
| 公共组件     | 200 行   |
| Service 文件 | 100 行   |
| Utils 文件   | 150 行   |

**超过限制时：**

- 拆分子组件
- 提取 hooks
- 分离工具函数
