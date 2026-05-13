# AGENTS.md

> AI Agent 项目指南，用于 Harness Engineering 读取项目上下文。

## 项目简介

核心力量少儿跑酷 · 教练助手运营后台，提供教练管理、会员等级、动作库、操作日志等核心业务功能。

### 技术栈

| 技术                      | 版本   | 用途           |
| ------------------------- | ------ | -------------- |
| Umi 4 + Umi Max           | 4.6.48 | 企业级应用框架 |
| React                     | 18.x   | UI 框架        |
| TypeScript                | 5.0.3  | 类型系统       |
| Ant Design                | 5.4.0  | UI 组件库      |
| Ant Design Pro Components | 2.4.4  | 中后台组件     |
| Axios                     | 1.16.0 | HTTP 客户端    |
| ECharts                   | 6.0.0  | 图表库         |
| Tailwind CSS              | 4.x    | 样式方案       |
| pnpm                      | -      | 包管理器       |

## 项目架构

```
src/
├── config/           # 配置层
│   ├── request.ts    # Token 管理、Axios 配置
│   └── theme.ts      # 主题配置
├── components/       # 公共组件（可复用）
├── constants/        # 常量定义
├── models/           # 全局状态（Umi Model）
├── pages/            # 页面组件
├── services/         # API 服务层
│   ├── auth.ts       # 认证接口
│   ├── user.ts       # 用户接口
│   ├── level.ts      # 等级接口
│   ├── log.ts        # 日志接口
│   └── request.ts    # HTTP 实例导出
├── types/            # TypeScript 类型定义
├── utils/            # 工具层
│   ├── http.ts       # HTTP 方法封装（GET/POST/PUT/DELETE）
│   ├── request.ts    # Axios 实例和拦截器
│   └── error.ts      # 统一错误处理
├── access.ts         # 权限控制（Umi Access）
├── app.ts            # 运行时配置
└── global.css        # 全局样式
```

## 快速导航

| 用途          | 路径                         |
| ------------- | ---------------------------- |
| 路由与菜单    | `.umirc.ts`                  |
| 布局系统      | Umi 内置 Layout              |
| 页面入口      | `src/pages/`                 |
| 全局组件      | `src/components/`            |
| 服务请求      | `src/services/`              |
| HTTP 方法     | `src/utils/http.ts`          |
| 错误处理      | `src/utils/error.ts`         |
| 请求配置      | `src/config/request.ts`      |
| 权限控制      | `src/access.ts`              |
| 类型定义      | `src/types/`                 |
| 编码规范      | `docs/conventions/README.md` |
| 全局样式      | `src/global.css`             |
| Tailwind 配置 | `tailwind.config.js`         |

## 依赖规则

```
pages → models/hooks → services → utils/config
  ↘        ↗
   components
```

**禁止的依赖：**

- ❌ pages 直接调用 services（必须通过 hooks/models）
- ❌ components 调用 services 或 pages
- ❌ services 依赖 pages 或 components

## 硬性规则（必须遵守）

### 路由规则

1. 路由统一在 `.umirc.ts` 配置，禁止手动写 Menu
2. 路由必须配置 `name` 和 `icon` 才能显示在菜单
3. 隐藏页面使用 `hideInMenu: true`
4. 需要权限控制使用 `access` 属性

### API 规则

5. API 统一封装到 `src/services/`
6. 禁止直接使用 `fetch` 或 `axios`，必须使用 `http` 方法
7. 使用 `import { http } from '@/services'` 或 `from '@/utils'`

### 代码规则

8. 禁止在页面内写复杂逻辑，使用 model/hooks 分层
9. 单文件代码不超过 300 行
10. 禁止使用 `any` 类型
11. 使用 `import type` 导入类型

### 组件规则

12. 按钮、表单、弹框统一使用 Ant Design 组件
13. 组件使用函数组件 + TypeScript
14. 组件 Props 必须有类型定义

### 状态管理规则

15. 表单字段实时监听必须使用 `Form.useWatch`，禁止 `form.getFieldValue`
16. 全局/跨组件状态使用 Umi Model（`src/models/`）+ `useModel`
17. 组件内部状态使用 `React.useState`
18. 禁止用 `useState` 存储表单字段值（会与 Form 状态不同步）

**优先级：`Form.useWatch` → Umi 内置 hooks → `useState`**

### 样式规则

15. 样式优先使用 Tailwind 类名
16. 复杂样式使用 CSS Modules（`.module.css`）
17. 禁止使用 Less（`.less` 文件）

## HTTP 请求使用

```typescript
// 导入 HTTP 实例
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
// src/types/index.ts
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// 使用类型导入
import type { UserInfo, ApiResponse } from '@/types';
```

## 环境变量

```bash
# .env
API_BASE_URL=/api
API_TIMEOUT=10000
APP_TITLE=React Admin
MOCK=true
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
