# 项目指南

## 项目简介

核心力量少儿跑酷 · 运营后台，基于 Umi 4 + React + TypeScript + Ant Design 构建。

## 技术栈

- **框架**: @umijs/max 4 + Umi Max
- **UI**: Ant Design 5 + Pro Components
- **语言**: TypeScript 5
- **样式**: Tailwind CSS 4
- **图表**: ECharts
- **包管理**: pnpm

## 快速开始

```bash
# 克隆项目
git clone <repository-url>
cd react-admin

# 安装依赖
pnpm install

# 启动开发
pnpm dev
```

访问 http://localhost:8000（`/api` 请求由 `.umirc.ts` 的 proxy 转发到后端）。

## 项目结构

```
src/
├── config/        # 配置文件（主题）
├── components/    # 公共组件
├── constants/     # 常量定义（权限码等）
├── hooks/         # 自定义 Hooks
├── models/        # 全局状态
├── pages/         # 页面
├── router/        # 路由辅助
├── services/      # API 接口
├── utils/         # 工具函数
├── types/         # 类型定义
├── access.ts      # 权限配置
└── app.tsx        # 运行时配置（layout / 路由守卫 / 初装）
```

## 核心规范

| 规范 | 说明                                      |
| ---- | ----------------------------------------- |
| 路由 | 在 `.umirc.ts` 配置，菜单由登录态动态下发 |
| 权限 | 使用 Umi Access，在 `src/access.ts` 配置  |
| 请求 | 封装到 `src/services/`，使用 `http` 方法  |
| 样式 | 优先 Tailwind，复杂样式用 CSS Modules     |
| 类型 | 禁止 any，使用类型导入                    |

## 禁止事项

- ❌ 手写侧边栏菜单
- ❌ 使用 any 类型
- ❌ 页面直接调用 services（应通过 hooks/models）
- ❌ 使用 Less 样式文件
- ❌ 直接使用 fetch/axios

## 开发命令

```bash
pnpm dev      # 启动开发服务器
pnpm build    # 构建生产版本
pnpm format   # 格式化代码
pnpm clean    # 清理 dist / node_modules / .umi
pnpm setup    # 重新生成 Umi 临时文件
```

## 文档导航

| 文档          | 路径                            |
| ------------- | ------------------------------- |
| 架构设计      | `docs/architecture/overview.md` |
| 编码规范      | `docs/conventions/README.md`    |
| AI Agent 指南 | `docs/AGENTS.md`                |
| 测试用例      | `TEST_CASES.md`                 |

## 常见问题

**Q: 如何新增页面？**

1. 在 `src/pages/` 创建页面组件
2. 在 `.umirc.ts` 添加路由配置（`name` + `icon` + `component`）
3. 如需权限，在 `src/access.ts` 配置

**Q: 如何新增 API？**

1. 在 `src/services/` 对应文件添加方法
2. 使用 `http.get/post/put/delete` 调用
3. 在 `src/types/` 定义类型

**Q: 如何添加样式？**

简单样式用 Tailwind 类名，复杂样式用 CSS Modules（`.module.css`）。
