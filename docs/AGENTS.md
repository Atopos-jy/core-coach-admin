# AGENTS.md

> AI Agent 项目指南，用于 Harness Engineering 读取项目上下文。

## 项目简介

核心力量少儿跑酷 · 运营后台，提供用户管理、会员标签、动作库、小程序技能、游戏资源、音乐资源、操作日志与 RBAC 权限体系等核心业务功能。

### 技术栈

| 技术                        | 版本      | 用途           |
| --------------------------- | --------- | -------------- |
| @umijs/max                  | ^4.6.48   | 企业级应用框架 |
| React                       | 18.x      | UI 框架        |
| TypeScript                  | 5.x       | 类型系统       |
| antd                        | ^5.22.6   | UI 组件库      |
| @ant-design/pro-components  | ^2.8.10   | 中后台组件     |
| @ant-design/icons           | ^5.0.1    | 图标库         |
| axios                       | ^1.16.0   | HTTP 客户端    |
| echarts / echarts-for-react | 6.x / 3.x | 图表库         |
| dayjs                       | ^1.11.20  | 日期处理       |
| xlsx                        | ^0.18.5   | Excel 导入导出 |
| Tailwind CSS                | ^4.2.4    | 样式方案       |
| pnpm                        | -         | 包管理器       |

## 项目架构

```
src/
├── access.ts                # 权限定义（Umi Access）
├── app.tsx                  # 运行时配置（layout / getInitialState / onRouteChange）
├── global.css               # 全局样式 + Tailwind 入口 + CSS 变量
├── assets/                  # 静态资源
├── components/              # 公共组件（Auth / HeaderActions / Logo / PermissionSkeleton / TagSelector）
├── config/                  # 主题等配置（theme.ts）
├── constants/               # 常量（permissions / permissionDeps / logFieldMap）
├── hooks/                   # 自定义 Hooks（useAuthStore / useColumnPermission / usePermissionSync 等）
├── models/                  # 全局状态（@umijs/max model）
├── pages/                   # 页面组件
├── router/                  # 路由辅助
├── services/                # API 服务层
│   ├── request.ts           # HTTP 实例导出
│   ├── login.ts             # 认证 / 权限接口
│   ├── center.ts            # 个人中心
│   ├── dashboard.ts         # 看板
│   ├── user.ts / tag.ts / action.ts / skill.ts
│   ├── game.ts / music.ts / log.ts
│   ├── admin.ts / role.ts / menu.ts / apiPermission.ts
│   └── flow.ts
├── types/                   # TypeScript 类型定义
└── utils/                   # 工具层
    ├── http.ts              # HTTP 方法封装（GET/POST/PUT/DELETE/download/getPage）
    ├── request.ts           # Axios 实例和拦截器
    ├── auth.ts              # 登录态
    ├── storage.ts           # localStorage 封装
    ├── menu.ts              # 菜单格式化（ProLayout）
    ├── permissionSync.ts    # 跨标签页权限/登录态同步
    ├── permissionCategories.ts
    ├── tagColor.ts          # 标签配色
    ├── export.ts            # Excel 导出
    ├── error.ts             # 统一错误处理
    └── index.ts
```

## 快速导航

| 用途          | 路径                               |
| ------------- | ---------------------------------- |
| 路由与菜单    | `.umirc.ts`                        |
| 布局 / 顶栏   | `src/app.tsx`（layout 运行时配置） |
| 页面入口      | `src/pages/`                       |
| 全局组件      | `src/components/`                  |
| 服务请求      | `src/services/`                    |
| HTTP 方法     | `src/utils/http.ts`                |
| 错误处理      | `src/utils/error.ts`               |
| 请求配置      | `src/utils/request.ts`             |
| 权限控制      | `src/access.ts`                    |
| 权限码常量    | `src/constants/permissions.ts`     |
| 类型定义      | `src/types/`                       |
| 编码规范      | `docs/conventions/README.md`       |
| 全局样式      | `src/global.css`                   |
| Tailwind 配置 | `tailwind.config.js`               |

## 依赖规则

```
pages → models/hooks → services → utils/config
  ↘        ↗
   components
```

**禁止的依赖：**

- ❌ components 调用 services 或 pages
- ❌ services 依赖 pages 或 components

## 硬性规则（必须遵守）

### 路由规则

1. 路由统一在 `.umirc.ts` 配置，禁止手写侧边栏菜单
2. 菜单数据由 `src/app.tsx` 的 `layout.menu.request` 从登录态缓存动态读取并格式化
3. 路由必须配置 `name` 和 `icon` 才能显示在菜单
4. 隐藏页面使用 `hideInMenu: true`
5. 需要权限控制使用 `access` 属性

### API 规则

6. API 统一封装到 `src/services/`
7. 禁止直接使用 `fetch` 或 `axios`，必须使用 `http` 方法
8. 使用 `import { http } from '@/services'` 或 `from '@/utils'`

### 代码规则

9. 禁止在页面内写复杂逻辑，使用 model/hooks 分层
10. 单文件代码不超过 300 行
11. 禁止使用 `any` 类型
12. 使用 `import type` 导入类型

### 组件规则

13. 按钮、表单、弹框统一使用 Ant Design 组件
14. 组件使用函数组件 + TypeScript
15. 组件 Props 必须有类型定义

### 状态管理规则

16. 表单字段实时监听必须使用 `Form.useWatch`，禁止 `form.getFieldValue` 用于渲染
17. 全局/跨组件状态使用 Umi Model（`src/models/`）+ `useModel`
18. 组件内部状态使用 `React.useState`
19. 禁止用 `useState` 存储表单字段值（会与 Form 状态不同步）

**优先级：`Form.useWatch` → Umi 内置 hooks → `useState`**

### 样式规则

20. 样式优先使用 Tailwind 类名
21. 复杂样式使用 CSS Modules（`.module.css`，camelCase 导出）
22. 禁止使用 Less（`.less` 文件）

## HTTP 请求使用

```typescript
import { http } from '@/services';

// GET 请求
const list = await http.get<UserInfo[]>('/user/list');

// POST 请求
await http.post<void>('/user/create', data);

// PUT 请求
await http.put<void>('/user/update', data);

// DELETE 请求
await http.delete<void>(`/user/${id}`);

// 下载文件
await http.download('/user/export', params, 'users.xlsx');

// 分页查询
const page = await http.getPage<UserInfo>('/user/page', {
  page: 1,
  pageSize: 10,
});
```

## 错误处理

```typescript
import { handleError, handleBusinessError } from '@/utils';

// 统一错误处理（已在 request.ts 中自动处理）
try {
  await http.get('/api/data');
} catch (error) {
  handleError(error);
}

// 业务错误单独处理
handleBusinessError(1001, '用户名或密码错误');
```

## 类型定义

```typescript
// src/types/
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

// 使用类型导入
import type { UserInfo, ApiResponse } from '@/types';
```

## 环境变量

```bash
# .env / .env.development / .env.production / .env.test
API_BASE_URL=http://192.168.10.7:8083
API_PREFIX=/api/v1
API_TIMEOUT=10000
APP_TITLE=少儿运动游戏
MOCK=false
```

> 开发环境 `/api` 请求由 `.umirc.ts` 中的 `proxy` 转发到后端。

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
