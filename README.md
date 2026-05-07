<<<<<<< HEAD

# 核心力量运营后台

基于 UmiJS 4 + Ant Design Pro 的中后台管理系统，提供教练管理、会员等级、动作库、操作日志等核心业务功能。

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 克隆项目

```bash
# 克隆仓库
git clone https://github.com/your-username/react-admin.git

# 进入项目目录
cd react-admin
```

### 安装依赖

```bash
# 安装 pnpm（如未安装）
npm install -g pnpm

# 安装项目依赖
pnpm install
```

### 启动开发

```bash
# 启动开发服务器
pnpm dev

# 或
pnpm start
```

访问 http://localhost:8000 进入系统。

### 构建生产

```bash
# 构建生产版本
pnpm build
```

---

## 技术栈

| 技术                      | 版本   | 用途           |
| ------------------------- | ------ | -------------- |
| React                     | 18.x   | UI 框架        |
| TypeScript                | 5.0.3  | 类型系统       |
| UmiJS                     | 4.6.48 | 企业级应用框架 |
| Ant Design                | 5.4.0  | UI 组件库      |
| Ant Design Pro Components | 2.4.4  | 中后台组件     |
| Axios                     | 1.16.0 | HTTP 客户端    |
| ECharts                   | 6.0.0  | 图表库         |
| Tailwind CSS              | 4.x    | 样式方案       |
| pnpm                      | -      | 包管理器       |

---

## 项目结构

```
react-admin/
├── .env                        # 环境变量（开发环境）
├── .env.production             # 环境变量（生产环境）
├── .harness/                   # Harness CI/CD 配置
│   └── evals/                  # 评估规则
│       ├── component-check.yml # 组件规范检查
│       ├── route-check.yml     # 路由规范检查
│       ├── style-check.yml     # 样式规范检查
│       └── type-check.yml      # 类型安全检查
├── .husky/                     # Git Hooks
│   ├── commit-msg              # 提交信息校验
│   └── pre-commit              # 提交前检查
├── docs/                       # 项目文档
│   ├── adr/                    # 架构决策记录
│   ├── architecture/           # 架构设计
│   ├── conventions/            # 开发规范
│   ├── plans/                  # 迭代计划
│   ├── reference/              # 参考资料
│   ├── skills/                 # AI Agent 技能
│   ├── AGENTS.md               # AI Agent 指南
│   └── PROJECT_GUIDE.md        # 项目指南
├── mock/                       # Mock 数据
│   ├── auth.ts                 # 认证接口 Mock
│   ├── level.ts                # 会员等级 Mock
│   ├── log.ts                  # 操作日志 Mock
│   └── user.ts                 # 用户管理 Mock
├── src/
│   ├── .env/                   # 环境变量模板
│   ├── config/                 # 配置文件
│   │   ├── request.ts          # 请求配置
│   │   └── theme.ts            # 主题配置
│   ├── components/             # 公共组件
│   ├── constants/              # 常量定义
│   ├── models/                 # 全局状态模型
│   ├── pages/                  # 页面组件
│   │   ├── Dashboard/          # 控制台
│   │   ├── Level/              # 会员等级
│   │   ├── Log/                # 操作日志
│   │   ├── Login/              # 登录页
│   │   ├── Settings/           # 系统设置
│   │   └── User/               # 教练管理
│   ├── services/               # API 服务层
│   │   ├── auth.ts             # 认证接口
│   │   ├── level.ts            # 等级接口
│   │   ├── log.ts              # 日志接口
│   │   ├── request.ts          # HTTP 实例导出
│   │   └── user.ts             # 用户接口
│   ├── types/                  # TypeScript 类型
│   ├── utils/                  # 工具函数
│   │   ├── error.ts            # 错误处理
│   │   ├── http.ts             # HTTP 方法封装
│   │   └── request.ts          # Axios 实例
│   ├── access.ts               # 权限控制
│   ├── app.ts                  # 运行时配置
│   └── global.css              # 全局样式
├── .eslintrc.js                # ESLint 配置
├── .prettierrc                 # Prettier 配置
├── .umirc.ts                   # Umi 核心配置
├── harness.config.ts           # Harness 配置
├── package.json                # 项目依赖
├── tailwind.config.js          # Tailwind 配置
└── tsconfig.json               # TypeScript 配置
```

---

## 核心功能

| 模块     | 路径          | 说明                 |
| -------- | ------------- | -------------------- |
| 认证     | `/login`      | 登录/登出、权限验证  |
| 控制台   | `/dashboard`  | 数据概览、图表展示   |
| 教练管理 | `/user/*`     | 教练列表、详情、操作 |
| 会员等级 | `/level`      | 等级配置、权益管理   |
| 动作库   | `/action`     | 动作分类、动作管理   |
| 操作日志 | `/log`        | 日志查询、审计       |
| 系统设置 | `/settings/*` | 管理员、配置、安全   |

---

## 开发规范

### 目录命名

- 页面目录：大驼峰（PascalCase），如 `User/List`
- 组件目录：大驼峰，如 `Guide`
- 文件命名：小驼峰（camelCase），如 `index.tsx`

### 组件规范

```tsx
// 函数组件 + TypeScript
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
// ❌ 错误：页面直接调用 API
const fetchData = async () => {
  const res = await axios.get('/api/users');
};

// ✅ 正确：通过 services 层封装
import { getUserList } from '@/services';

const { data, loading } = useRequest(() => getUserList(params));
```

### 样式规范

```tsx
// ✅ 简单样式 - Tailwind
<div className="flex gap-4 p-6 bg-white rounded-lg">

// ✅ 复杂样式 - CSS Modules
import styles from './index.module.css';
<div className={styles.complexLayout}>

// ❌ 不再使用 Less
// import './index.less';
```

### 类型规范

```ts
// ✅ 使用类型导入
import type { UserInfo } from '@/types';

// ❌ 禁止使用 any
const data: any = {}; // 错误

// ✅ 使用 unknown 或具体类型
const data: unknown = {};
const user: UserInfo = {};
```

---

## 配置文件说明

### 环境变量

```bash
# .env - 开发环境
API_BASE_URL=/api
API_TIMEOUT=10000
APP_TITLE=React Admin
MOCK=true

# .env.production - 生产环境
API_BASE_URL=/api
API_TIMEOUT=10000
APP_TITLE=React Admin
MOCK=false
```

### Harness 评估规则

| 文件                                 | 说明                          |
| ------------------------------------ | ----------------------------- |
| `.harness/evals/component-check.yml` | 组件命名、导出、行数检查      |
| `.harness/evals/route-check.yml`     | 路由 name/icon/component 检查 |
| `.harness/evals/style-check.yml`     | 样式方案检查（禁止 Less）     |
| `.harness/evals/type-check.yml`      | 类型安全检查（禁止 any）      |

### Git Hooks

- **pre-commit**: 执行 lint-staged，检查代码格式和规范
- **commit-msg**: 校验提交信息格式

---

## NPM Scripts

| 命令          | 说明           |
| ------------- | -------------- |
| `pnpm dev`    | 启动开发服务器 |
| `pnpm build`  | 构建生产版本   |
| `pnpm format` | 格式化代码     |
| `pnpm setup`  | 初始化项目     |

---

## 架构分层

```
┌─────────────────────────────────────────────────────────┐
│                    Pages（页面层）                       │
│  - 负责页面布局和交互逻辑                                │
│  - 通过 hooks/models 获取数据                           │
├─────────────────────────────────────────────────────────┤
│                 Models/Hooks（状态层）                   │
│  - 封装业务逻辑和数据获取                                │
│  - 调用 services 层                                     │
├─────────────────────────────────────────────────────────┤
│                   Services（服务层）                     │
│  - 封装 API 调用                                        │
│  - 处理请求/响应                                        │
├─────────────────────────────────────────────────────────┤
│                    Utils（工具层）                       │
│  - HTTP 方法封装                                        │
│  - 错误处理                                             │
│  - 通用工具函数                                          │
└─────────────────────────────────────────────────────────┘
```

### 依赖规则

```
pages → models/hooks → services → utils
  ↘        ↗
   components
```

**禁止的依赖：**

- ❌ pages 直接调用 services
- ❌ components 调用 services 或 pages
- ❌ services 依赖 pages 或 components

---

## 注意事项

1. **不要手动创建 `src/.umi` 目录**，由 Umi 自动生成
2. **不要创建 `src/layouts/index.tsx`**，使用 Umi 内置 Layout
3. **页面组件不要直接调用 services**，通过 hooks/models 封装
4. **路由配置在 `.umirc.ts`**，不要使用约定式路由
5. **样式使用 Tailwind 类名**，不再使用 Less
6. **复杂样式使用 CSS Modules**（`.module.css`），避免全局污染
7. **Token 存储在 localStorage**，注意 XSS 防护

---

## 文档导航

| 文档          | 路径                            | 说明              |
| ------------- | ------------------------------- | ----------------- |
| 项目指南      | `docs/PROJECT_GUIDE.md`         | 快速入门指南      |
| AI Agent 指南 | `docs/AGENTS.md`                | AI Agent 项目规范 |
| 架构设计      | `docs/architecture/overview.md` | 系统架构说明      |
| 开发规范      | `docs/conventions/README.md`    | 编码规范          |
| 架构决策      | `docs/adr/`                     | 架构决策记录      |

---

## License

# MIT

# core-coach-web

## Getting started

To make it easy for you to get started with GitLab, here's a list of recommended next steps.

Already a pro? Just edit this README.md and make it your own. Want to make it easy? [Use the template at the bottom](#editing-this-readme)!

## Add your files

- [ ] [Create](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#create-a-file) or [upload](https://docs.gitlab.com/ee/user/project/repository/web_editor.html#upload-a-file) files
- [ ] [Add files using the command line](https://docs.gitlab.com/ee/gitlab-basics/add-file.html#add-a-file-using-the-command-line) or push an existing Git repository with the following command:

```
cd existing_repo
git remote add origin http://192.168.10.6:9980/atopos-jy/core-coach-web.git
git branch -M master
git push -uf origin master
```

## Integrate with your tools

- [ ] [Set up project integrations](http://192.168.10.6/atopos-jy/core-coach-web/-/settings/integrations)

## Collaborate with your team

- [ ] [Invite team members and collaborators](https://docs.gitlab.com/ee/user/project/members/)
- [ ] [Create a new merge request](https://docs.gitlab.com/ee/user/project/merge_requests/creating_merge_requests.html)
- [ ] [Automatically close issues from merge requests](https://docs.gitlab.com/ee/user/project/issues/managing_issues.html#closing-issues-automatically)
- [ ] [Enable merge request approvals](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/)
- [ ] [Set auto-merge](https://docs.gitlab.com/ee/user/project/merge_requests/merge_when_pipeline_succeeds.html)

## Test and Deploy

Use the built-in continuous integration in GitLab.

- [ ] [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/index.html)
- [ ] [Analyze your code for known vulnerabilities with Static Application Security Testing (SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
- [ ] [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
- [ ] [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
- [ ] [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)

---

# Editing this README

When you're ready to make this README your own, just edit this file and use the handy template below (or feel free to structure it however you want - this is just a starting point!). Thanks to [makeareadme.com](https://www.makeareadme.com/) for this template.

## Suggestions for a good README

Every project is different, so consider which of these sections apply to yours. The sections used in the template are suggestions for most open source projects. Also keep in mind that while a README can be too long and detailed, too long is better than too short. If you think your README is too long, consider utilizing another form of documentation rather than cutting out information.

## Name

Choose a self-explaining name for your project.

## Description

Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges

On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals

Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation

Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage

Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support

Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap

If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing

State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment

Show your appreciation to those who have contributed to the project.

## License

For open source projects, say how it is licensed.

## Project status

If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.

> > > > > > > 7c8707c284cb8ed2f2b3eb88f9fa04bb0ae1885e
