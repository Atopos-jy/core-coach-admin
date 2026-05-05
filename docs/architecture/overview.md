# 系统架构概览

## 技术栈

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

## 分层架构

```
┌─────────────────────────────────────────────────────────┐
│                    Pages（页面层）                       │
│  - 负责页面布局和交互逻辑                                │
│  - 通过 hooks/models 获取数据                           │
│  - 禁止直接调用 services                                │
├─────────────────────────────────────────────────────────┤
│                 Models/Hooks（状态层）                   │
│  - 封装业务逻辑和数据获取                                │
│  - 调用 services 层                                     │
│  - 管理组件状态                                          │
├─────────────────────────────────────────────────────────┤
│                   Services（服务层）                     │
│  - 封装 API 调用                                        │
│  - 处理请求/响应                                        │
│  - 禁止依赖 UI 层                                       │
├─────────────────────────────────────────────────────────┤
│                    Utils（工具层）                       │
│  - HTTP 方法封装（http.ts）                             │
│  - Axios 实例和拦截器（request.ts）                     │
│  - 错误处理（error.ts）                                 │
│  - 通用工具函数                                          │
├─────────────────────────────────────────────────────────┤
│                    Config（配置层）                      │
│  - 请求配置（request.ts）                               │
│  - 主题配置（theme.ts）                                 │
│  - 环境变量管理                                          │
└─────────────────────────────────────────────────────────┘
```

## 依赖规则

```
pages → models/hooks → services → utils/config
  ↘        ↗
   components
```

**禁止的依赖：**

- ❌ pages 直接调用 services
- ❌ components 调用 services 或 pages
- ❌ services 依赖 pages 或 components

## 核心模块

| 模块      | 路径                    | 说明                     |
| --------- | ----------------------- | ------------------------ |
| 路由配置  | `.umirc.ts`             | 配置式路由 + 权限        |
| 布局系统  | Umi 内置 Layout         | 自动生成菜单             |
| 页面入口  | `src/pages/`            | 业务页面组件             |
| 公共组件  | `src/components/`       | 可复用组件               |
| 服务请求  | `src/services/`         | API 接口封装             |
| HTTP 工具 | `src/utils/http.ts`     | GET/POST/PUT/DELETE 封装 |
| 错误处理  | `src/utils/error.ts`    | 统一错误处理             |
| 请求配置  | `src/config/request.ts` | Token 管理、Axios 配置   |
| 权限控制  | `src/access.ts`         | Umi Access               |
| 全局状态  | `src/models/`           | Umi Model                |
| 类型定义  | `src/types/`            | TypeScript 类型          |

## 菜单规则

菜单全部由 Umi 自动生成，不手写任何侧边栏。

```ts
// .umirc.ts 路由配置
{
  path: '/user',
  name: '教练管理',    // 菜单名称
  icon: 'TeamOutlined', // 菜单图标
  routes: [...]
}
```

## 请求流程

```
页面组件
    ↓
useRequest / hooks
    ↓
services/*.ts (API 方法)
    ↓
utils/http.ts (HTTP 方法)
    ↓
utils/request.ts (Axios 实例)
    ↓
config/request.ts (配置、Token)
    ↓
后端 API
```

## 样式方案

| 场景     | 方案            | 示例                                      |
| -------- | --------------- | ----------------------------------------- |
| 简单样式 | Tailwind 类名   | `className="flex gap-4 p-6"`              |
| 复杂样式 | CSS Modules     | `import styles from './index.module.css'` |
| 组件样式 | Ant Design 内置 | 使用组件默认样式                          |
| 全局样式 | global.css      | `src/global.css`                          |

**禁止使用 Less**
