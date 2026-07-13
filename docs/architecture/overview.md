# 系统架构概览

## 技术栈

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

## 分层架构

```
┌─────────────────────────────────────────────────────────┐
│                    Pages（页面层）                       │
│  - 负责页面布局和交互逻辑                                │
│  - 通过 hooks/models 获取数据                           │
├─────────────────────────────────────────────────────────┤
│                 Models / Hooks（状态层）                 │
│  - 封装业务逻辑与数据获取                                │
│  - 调用 services 层                                     │
├─────────────────────────────────────────────────────────┤
│                   Services（服务层）                     │
│  - 封装 API 调用                                        │
│  - 处理请求 / 响应                                      │
├─────────────────────────────────────────────────────────┤
│                    Utils（工具层）                       │
│  - HTTP 方法封装（http.ts）                             │
│  - Axios 实例和拦截器（request.ts）                     │
│  - 错误处理（error.ts）                                 │
│  - 鉴权、存储、菜单格式化、权限同步等                    │
├─────────────────────────────────────────────────────────┤
│                    Config（配置层）                      │
│  - 主题配置（theme.ts）                                 │
│  - 环境变量（.umirc.ts define）                         │
└─────────────────────────────────────────────────────────┘
```

## 依赖规则

```
pages → models/hooks → services → utils/config
  ↘        ↗
   components
```

**禁止的依赖：**

- ❌ components 调用 services 或 pages
- ❌ services 依赖 pages 或 components

## 核心模块

| 模块 | 路径 | 说明 |
| --- | --- | --- |
| 路由配置 | `.umirc.ts` | 配置式路由 + proxy + define |
| 布局系统 | `src/app.tsx` | layout 运行时配置 + 顶栏 + 路由守卫 |
| 页面入口 | `src/pages/` | 业务页面组件 |
| 公共组件 | `src/components/` | Auth / HeaderActions / Logo 等 |
| 服务请求 | `src/services/` | API 接口封装 |
| HTTP 工具 | `src/utils/http.ts` | GET/POST/PUT/DELETE/download/getPage |
| 错误处理 | `src/utils/error.ts` | 统一错误处理 |
| 请求配置 | `src/utils/request.ts` | Token 管理、Axios 配置 |
| 权限控制 | `src/access.ts` | Umi Access |
| 权限码 | `src/constants/permissions.ts` | 权限码与依赖关系 |
| 全局状态 | `src/models/` | Umi Model |
| 类型定义 | `src/types/` | TypeScript 类型 |

## 菜单规则

菜单由 `src/app.tsx` 中 `layout.menu.request` 从登录态缓存（`getUserInfo` 中的 `menus`）读取，经 `formatMenusForProLayout` 格式化后下发给 ProLayout，不手写侧边栏。

```ts
// .umirc.ts 路由配置
{
  path: '/user',
  name: '用户管理',
  icon: 'TeamOutlined',
  component: './User/List',
}
```

## 请求流程

```
页面组件
    ↓
useRequest / hooks / useModel
    ↓
services/*.ts (API 方法)
    ↓
utils/request.ts (Axios 实例、配置、Token)
    ↓
后端 API
```

## 样式方案

| 场景     | 方案            | 示例                                      |
| -------- | --------------- | ----------------------------------------- |
| 简单样式 | Tailwind 类名   | `className="flex gap-4 p-6"`              |
| 复杂样式 | CSS Modules     | `import styles from './index.module.css'` |
| 组件样式 | Ant Design 内置 | 使用组件默认样式                          |
| 全局样式 | global.css      | `src/global.css`（含 CSS 变量）           |

**禁止使用 Less**
