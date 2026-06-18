# 核心力量少儿跑酷管理后台

基于 UmiJS 4 + Ant Design Pro 的中后台管理系统，面向少儿跑酷业务的数字化运营，提供用户管理、会员标签、动作库、小程序技能、游戏资源、音乐资源、操作日志与权限体系等核心功能。

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 克隆项目

```bash
git clone https://github.com/your-username/react-admin.git
cd react-admin
```

### 安装依赖

```bash
# 安装 pnpm（如未安装）
npm install -g pnpm

# 安装项目依赖（postinstall 会自动执行 max setup）
pnpm install
```

### 启动开发

```bash
pnpm dev
# 或
pnpm start
```

开发服务默认监听 http://localhost:8000，`/api` 请求通过 proxy 转发到后端（见 `.umirc.ts` 中 `proxy` 配置）。

### 构建生产

```bash
pnpm build
```

### 清理缓存

```bash
pnpm clean
```

---

## 技术栈

| 技术                        | 版本      | 用途           |
| --------------------------- | --------- | -------------- |
| React                       | 18.x      | UI 框架        |
| TypeScript                  | 5.x       | 类型系统       |
| @umijs/max                  | ^4.6.48   | 企业级应用框架 |
| antd                        | ^5.22.6   | UI 组件库      |
| @ant-design/pro-components  | ^2.8.10   | 中后台组件     |
| @ant-design/icons           | ^5.0.1    | 图标库         |
| axios                       | ^1.16.0   | HTTP 客户端    |
| echarts / echarts-for-react | 6.x / 3.x | 图表可视化     |
| dayjs                       | ^1.11.20  | 日期处理       |
| xlsx                        | ^0.18.5   | Excel 导入导出 |
| Tailwind CSS                | ^4.2.4    | 原子化样式方案 |
| pnpm                        | -         | 包管理器       |

---

## 项目结构

```
react-admin/
├── .env                        # 公共环境变量
├── .env.development            # 开发环境变量
├── .env.production             # 生产环境变量
├── .env.test                   # 测试环境变量
├── .harness/                   # Harness 评估规则
│   ├── evals/                  # 组件/路由/样式/类型检查
│   └── skills/                 # AI 技能
├── .husky/                     # Git Hooks（pre-commit / commit-msg）
├── docs/                       # 项目文档
│   ├── adr/                    # 架构决策记录
│   ├── architecture/           # 架构设计
│   ├── conventions/            # 开发规范
│   ├── plans/                  # 迭代计划
│   ├── reference/              # 参考资料
│   ├── skills/                 # AI Agent 技能
│   ├── AGENTS.md               # AI Agent 指南
│   └── PROJECT_GUIDE.md        # 项目指南
├── public/                     # 静态资源
├── src/
│   ├── access.ts               # 权限定义
│   ├── app.tsx                 # 运行时配置（layout / 初装 / 路由守卫）
│   ├── global.css              # 全局样式 + Tailwind 入口
│   ├── assets/                 # 静态资源
│   ├── components/             # 公共组件
│   │   ├── Auth/               # 权限包裹组件
│   │   ├── HeaderActions/      # 顶栏操作区
│   │   ├── Logo/               # 品牌 Logo
│   │   ├── PermissionSkeleton/ # 权限骨架屏
│   │   └── TagSelector/        # 标签选择器
│   ├── config/                 # 配置
│   │   └── theme.ts            # 主题配置
│   ├── constants/              # 常量
│   │   ├── index.ts
│   │   ├── logFieldMap.ts      # 日志字段映射
│   │   ├── permissionDeps.ts   # 权限依赖关系
│   │   └── permissions.ts      # 权限码常量
│   ├── hooks/                  # 自定义 Hooks
│   │   ├── useAsyncEffect.ts
│   │   ├── useAuthStore.ts
│   │   ├── useColumnPermission.ts
│   │   ├── useDebounceFn.ts
│   │   └── usePermissionSync.ts
│   ├── models/                 # 全局数据模型（@umijs/max model）
│   │   ├── global.ts           # 全局状态
│   │   ├── notification.ts     # 消息通知
│   │   ├── tabs.ts             # 多标签页
│   │   ├── menu.ts / role.ts / admin.ts / apiPermission.ts
│   │   ├── user.ts / tag.ts / action.ts / skill.ts
│   │   └── game.ts
│   ├── pages/                  # 页面组件
│   │   ├── Dashboard/          # 数据看板
│   │   ├── User/               # 用户管理（List / Detail / components）
│   │   ├── Tag/                # 会员标签管理
│   │   ├── Skill/              # 小程序技能管理
│   │   ├── Action/             # 动作库管理
│   │   ├── Game/               # 游戏管理（List / Admin / Property / Detail）
│   │   ├── Music/              # 音乐管理
│   │   ├── Log/                # 操作日志
│   │   ├── Settings/           # 系统设置（Admin / Role / Menu / ApiPermission）
│   │   ├── Login/              # 登录
│   │   ├── Profile/            # 个人中心
│   │   ├── Access/             # 权限演示
│   │   └── Exception/          # 403 / 404 / 500
│   ├── router/                 # 路由辅助
│   ├── services/               # API 服务层
│   │   ├── request.ts          # axios 实例导出
│   │   ├── login.ts            # 认证 / 权限接口
│   │   ├── center.ts           # 个人中心
│   │   ├── dashboard.ts        # 看板接口
│   │   ├── user.ts / tag.ts / action.ts / skill.ts
│   │   ├── game.ts / music.ts / log.ts
│   │   ├── admin.ts / role.ts / menu.ts / apiPermission.ts
│   │   ├── flow.ts             # 流程接口
│   │   └── index.ts
│   ├── types/                  # TypeScript 类型定义
│   ├── utils/                  # 工具函数
│   │   ├── request.ts          # axios 实例
│   │   ├── http.ts             # HTTP 方法封装
│   │   ├── auth.ts             # 登录态
│   │   ├── storage.ts          # localStorage 封装
│   │   ├── menu.ts             # 菜单格式化
│   │   ├── permissionSync.ts   # 跨标签页权限同步
│   │   ├── permissionCategories.ts
│   │   ├── tagColor.ts         # 标签配色
│   │   ├── export.ts           # Excel 导出
│   │   ├── error.ts            # 错误处理
│   │   └── index.ts
│   └── document.ejs            # HTML 模板
├── .eslintrc.js                # ESLint 配置
├── .lintstagedrc               # lint-staged 配置
├── .prettierrc                 # Prettier 配置
├── .stylelintrc.js             # Stylelint 配置
├── .umirc.ts                   # Umi 核心配置（路由 / proxy / define）
├── harness.config.ts           # Harness 配置
├── package.json
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── typings.d.ts
├── TEST_CASES.md               # 测试用例文档
```

---

## 核心功能

| 模块       | 路径                       | 说明                              |
| ---------- | -------------------------- | --------------------------------- |
| 认证       | `/login`                   | 登录 / 登出，token + 菜单权限下发 |
| 数据看板   | `/dashboard`               | 关键指标概览、ECharts 图表        |
| 用户管理   | `/user`                    | 用户列表、用户详情                |
| 会员标签   | `/tag`                     | 标签配置与权益管理                |
| 小程序技能 | `/skill`                   | 小程序技能维护                    |
| 动作库     | `/action`                  | 跑酷动作分类与管理                |
| 游戏管理   | `/game/list`               | 游戏列表                          |
|            | `/game/admin`              | 管理员收藏                        |
|            | `/game/property`           | 游戏类型                          |
|            | `/game/detail/:id`         | 游戏详情                          |
| 音乐管理   | `/music`                   | 音乐资源维护                      |
| 操作日志   | `/log`                     | 操作审计查询                      |
| 系统设置   | `/settings/admin`          | 管理员管理                        |
|            | `/settings/role`           | 角色管理                          |
|            | `/settings/menu`           | 菜单管理                          |
|            | `/settings/api-permission` | API 权限管理                      |
| 个人中心   | `/profile`                 | 当前管理员信息                    |
| 异常页     | `/403` `/500` `*`          | 异常与 404                        |

---

## 开发规范

### 目录与文件命名

- 页面目录：大驼峰（PascalCase），如 `User/List`、`Game/Detail`
- 组件目录：大驼峰，如 `HeaderActions`
- 文件命名：小驼峰（camelCase），如 `index.tsx`、`useAuthStore.ts`

### 组件规范

```tsx
import React from 'react';

interface Props {
  title: string;
}

const MyComponent: React.FC<Props> = ({ title }) => {
  return <div>{title}</div>;
};

export default MyComponent;
```

### API 调用规范

```tsx
// ❌ 错误：页面直接调用 axios
const res = await axios.get('/api/v1/users');

// ✅ 正确：通过 services 层封装
import { getUserList } from '@/services';

const { data, loading } = useRequest(() => getUserList(params));
```

### 样式规范

```tsx
// ✅ 简单样式 - Tailwind
<div className="flex gap-4 p-6 bg-white rounded-lg">

// ✅ 复杂样式 - CSS Modules（.module.css，camelCase 导出）
import styles from './index.module.css';
<div className={styles.complexLayout}>

// ❌ 不使用 Less
```

### 类型规范

```ts
// ✅ 使用类型导入
import type { UserInfo } from '@/types';

// ❌ 禁止 any
// ✅ 使用 unknown 或具体类型
const data: unknown = {};
const user: UserInfo = {} as UserInfo;
```

---

## 配置文件说明

### 环境变量

项目通过 `.umirc.ts` 中的 `define` 注入环境变量，支持 `.env` / `.env.development` / `.env.production` / `.env.test`：

```bash
# 公共
API_PREFIX=/api/v1
API_TIMEOUT=10000
APP_TITLE=少儿运动游戏

# 开发 / 生产
API_BASE_URL=http://192.168.10.7:8083
MOCK=false
```

> 实际开发请求由 `.umirc.ts` 中的 `proxy` 转发到后端服务（默认 `http://192.168.10.7:85`）。

### 路由

路由集中配置在 `.umirc.ts`，不使用约定式路由。系统设置等模块通过子路由嵌套，详情页通过 `hideInMenu: true` 隐藏菜单。

### Harness 评估规则

| 文件                                 | 说明                          |
| ------------------------------------ | ----------------------------- |
| `.harness/evals/component-check.yml` | 组件命名、导出、行数检查      |
| `.harness/evals/route-check.yml`     | 路由 name/icon/component 检查 |
| `.harness/evals/style-check.yml`     | 样式方案检查（禁止 Less）     |
| `.harness/evals/type-check.yml`      | 类型安全检查（禁止 any）      |

### Git Hooks

- **pre-commit**: 执行 `lint-staged`（按 `.lintstagedrc` 配置）
- **commit-msg**: 校验提交信息格式

---

## NPM Scripts

| 命令           | 说明                                  |
| -------------- | ------------------------------------- |
| `pnpm dev`     | 启动开发服务器（`max dev`）           |
| `pnpm start`   | 同 `dev`                              |
| `pnpm build`   | 构建生产版本（`max build`）           |
| `pnpm setup`   | 初始化 / 重新生成 Umi 临时文件        |
| `pnpm format`  | Prettier 全量格式化                   |
| `pnpm clean`   | 清理 `dist` / `node_modules` / `.umi` |
| `pnpm prepare` | 安装 Husky Git Hooks（postinstall）   |

---

## 架构分层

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
│  - HTTP 方法封装、错误处理                              │
│  - 鉴权、存储、菜单格式化、权限同步等                    │
└─────────────────────────────────────────────────────────┘
```

### 依赖方向

```
pages → models/hooks → services → utils
  ↘        ↗
   components
```

**禁止的依赖：**

- ❌ components 调用 services 或 pages
- ❌ services 依赖 pages 或 components

---

## 权限体系

- 登录后通过 `fetchAndCacheAuthInfo` 拉取并缓存当前用户菜单与权限码（`src/services/login.ts`）
- 权限码定义见 `src/constants/permissions.ts`，依赖关系见 `permissionDeps.ts`
- 页面级权限通过 `src/access.ts` + `src/components/Auth` 控制
- 列级权限通过 `useColumnPermission` Hook 控制
- 跨标签页权限/登录态同步见 `src/utils/permissionSync.ts` 与 `usePermissionSync`
- 权限码定义见 `src/constants/permissions.ts`

---

## 注意事项

1. **不要手动创建 `src/.umi` 目录**，由 Umi 自动生成（`pnpm setup`）
2. **不要创建 `src/layouts/index.tsx`**，使用 `src/app.tsx` 中的 `layout` 运行时配置
3. **路由配置在 `.umirc.ts`**，不使用约定式路由
4. **样式优先 Tailwind**，复杂样式使用 CSS Modules（`.module.css`）
5. **Token 存储在 localStorage**，注意 XSS 防护；登出时通过 `storage` 工具清理
6. **新增页面后**：在 `.umirc.ts` 注册路由，并在 `services` / `models` 同步对应数据层

---

## 文档导航

| 文档          | 路径                            | 说明              |
| ------------- | ------------------------------- | ----------------- |
| 项目指南      | `docs/PROJECT_GUIDE.md`         | 快速入门指南      |
| AI Agent 指南 | `docs/AGENTS.md`                | AI Agent 项目规范 |
| 架构设计      | `docs/architecture/overview.md` | 系统架构说明      |
| 开发规范      | `docs/conventions/README.md`    | 编码规范          |
| 架构决策      | `docs/adr/`                     | 架构决策记录      |
| 测试用例      | `TEST_CASES.md`                 | 业务测试用例      |

---

## License

MIT
