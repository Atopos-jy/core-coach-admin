# Core Coach Admin

基于 UmiJS 4 + Ant Design Pro 的中后台管理系统，面向少儿跑酷业务的数字化运营平台。

[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/) [![UmiJS](https://img.shields.io/badge/UmiJS-4.x-1177C0?logo=umijs)](https://umijs.org/) [![Ant Design](https://img.shields.io/badge/Antd-5.x-0170FE?logo=antdesign)](https://ant.design/) [![License](https://img.shields.io/badge/License-MIT-green)](./LICENSE)

## 预览

| 登录                            | 数据看板                                |
| ------------------------------- | --------------------------------------- |
| ![login](docs/images/login.png) | ![dashboard](docs/images/dashboard.png) |

| 用户管理                      | 标签管理                    |
| ----------------------------- | --------------------------- |
| ![user](docs/images/user.png) | ![tag](docs/images/tag.png) |

| 技能管理                        | 动作库                            |
| ------------------------------- | --------------------------------- |
| ![skill](docs/images/skill.png) | ![action](docs/images/action.png) |

| 游戏列表 | 游戏详情 |
| --- | --- |
| ![game-list](docs/images/game-list.png) | ![game-detail](docs/images/game-detail.png) |

## 功能

| 模块       | 说明                                              |
| ---------- | ------------------------------------------------- |
| 登录认证   | 双 Token 自动刷新，支持账号/邮箱/验证码多方式登录 |
| 数据看板   | 关键指标概览、ECharts 可视化图表                  |
| 用户管理   | 用户列表、详情、批量操作                          |
| 会员标签   | 标签配置与用户关联管理                            |
| 小程序技能 | 基础问答与创作技能维护                            |
| 动作库     | 跑酷动作分类与状态管理                            |
| 游戏管理   | 游戏列表、详情、管理员收藏、游戏类型              |
| 音乐管理   | 音乐资源上传与管理                                |
| 操作日志   | 操作审计查询与批量导出                            |
| RBAC 权限  | 角色/菜单/API 三级权限体系，按钮级鉴权            |
| 个人中心   | 邮箱/昵称/密码修改，SSE 实时通知                  |

## 快速开始

### 环境要求

- Node.js >= 18
- pnpm >= 8

### 安装与运行

```bash
# 克隆项目
git clone https://github.com/Atopos-jy/react-admin.git
cd react-admin

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

开发服务默认监听 `http://localhost:8000`，`/api` 请求通过 proxy 转发到后端。

```bash
# 构建生产
pnpm build
```

## 技术栈

| 技术                          | 用途           |
| ----------------------------- | -------------- |
| React 18 + TypeScript 5       | 核心框架       |
| UmiJS 4 (max)                 | 企业级应用框架 |
| Ant Design 5 + Pro Components | UI 组件库      |
| Tailwind CSS                  | 原子化样式     |
| ECharts                       | 图表可视化     |
| Axios                         | HTTP 客户端    |
| Day.js                        | 日期处理       |
| xlsx                          | Excel 导入导出 |

## 项目结构

```
src/
├── access.ts              # 权限定义
├── app.tsx                # 运行时配置（layout / 路由守卫）
├── components/            # 公共组件
├── config/                # 主题配置
├── constants/             # 权限码、字段映射等常量
├── hooks/                 # 自定义 Hooks
├── models/                # 全局状态（@umijs/max model）
├── pages/                 # 页面组件
│   ├── Dashboard/         # 数据看板
│   ├── Login/             # 登录
│   ├── User/              # 用户管理
│   ├── Tag/               # 标签管理
│   ├── Skill/             # 技能管理
│   ├── Action/            # 动作库
│   ├── Game/              # 游戏管理
│   ├── Music/             # 音乐管理
│   ├── Log/               # 操作日志
│   ├── Settings/          # 系统设置（管理员/角色/菜单/API权限）
│   ├── Profile/           # 个人中心
│   └── Exception/         # 403 / 404 / 500
├── services/              # API 服务层
├── types/                 # TypeScript 类型
└── utils/                 # 工具函数（auth / request / storage / export）
```

## 架构

```
Pages（页面层）
  ↓
Models / Hooks（状态层）
  ↓
Services（服务层）
  ↓
Utils（工具层）
```

- **页面不直接调用 axios**，通过 services 层封装
- **样式优先 Tailwind**，复杂场景使用 CSS Modules
- **类型禁止 any**，统一使用 `import type` 导入

## 权限体系

登录后下发菜单与权限码，前端通过三级权限控制：

- **页面级**：`src/access.ts` + Auth 组件，无权限路由自动拦截
- **按钮/列级**：`useColumnPermission` Hook，无权限元素不展示
- **跨标签页**：`usePermissionSync` 实时同步登录态与权限变更

权限码定义见 `src/constants/permissions.ts`，依赖关系见 `permissionDeps.ts`。

## 文档

| 文档 | 说明 |
| --- | --- |
| [项目指南](./docs/PROJECT_GUIDE.md) | 快速入门与最佳实践 |
| [架构设计](./docs/architecture/overview.md) | 系统架构说明 |
| [权限体系设计](./docs/architecture/permission-system-design.md) | RBAC 详细设计 |
| [开发规范](./docs/conventions/README.md) | 编码与命名规范 |
| [测试用例](./docs/TEST_CASES.md) | 业务测试用例 |

## License

MIT
