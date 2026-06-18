# 项目文档

本文档目录按 [Diátaxis](https://diataxis.fr/) 框架组织，分为四类：

## 📁 文档结构

| 目录            | 类型 | 说明                                          |
| --------------- | ---- | --------------------------------------------- |
| `architecture/` | 架构 | 系统架构设计、技术选型、模块关系              |
| `conventions/`  | 规范 | 编码规范、命名规范、Git 提交规范              |
| `adr/`          | 决策 | 架构决策记录（Architecture Decision Records） |
| `reference/`    | 参考 | 外部链接、API 文档、第三方资料                |

## 📄 根目录文档

| 文件                    | 说明                              |
| ----------------------- | --------------------------------- |
| `README.md`             | 项目总览与快速开始                |
| `TEST_CASES.md`         | 业务测试用例                      |
| `docs/AGENTS.md`        | AI Agent 项目指南（Harness 读取） |
| `docs/PROJECT_GUIDE.md` | 项目快速入门指南                  |

## 🤖 Harness Engineering 配置

### 配置文件

| 文件                | 说明             |
| ------------------- | ---------------- |
| `harness.config.ts` | Harness 核心配置 |
| `.harness/evals/`   | 评估规则目录     |

### 当前评估规则

| 文件                  | 说明                          |
| --------------------- | ----------------------------- |
| `component-check.yml` | 组件命名、导出、行数检查      |
| `route-check.yml`     | 路由 name/icon/component 检查 |
| `state-check.yml`     | 状态管理优先级检查            |
| `style-check.yml`     | 样式方案检查（禁止 Less）     |
| `type-check.yml`      | 类型安全检查（禁止 any）      |
