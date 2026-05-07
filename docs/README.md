# 项目文档

本文档目录按 [Diátaxis](https://diataxis.fr/) 框架组织，分为四类：

## 📁 文档结构

| 目录            | 类型 | 说明                                          |
| --------------- | ---- | --------------------------------------------- |
| `architecture/` | 架构 | 系统架构设计、技术选型、模块关系              |
| `conventions/`  | 规范 | 编码规范、命名规范、Git 提交规范              |
| `design/`       | 设计 | UI/UX 设计稿、交互说明、组件设计规范          |
| `adr/`          | 决策 | 架构决策记录（Architecture Decision Records） |
| `plans/`        | 计划 | 迭代计划、任务分解、进度跟踪                  |
| `reference/`    | 参考 | 外部链接、API 文档、第三方资料                |
| `skills/`       | 技能 | AI Agent 技能定义（Harness Engineering）      |

## 📄 核心文档

| 文件               | 说明                              |
| ------------------ | --------------------------------- |
| `AGENTS.md`        | AI Agent 项目指南（Harness 读取） |
| `PROJECT_GUIDE.md` | 项目快速入门指南                  |

## 🤖 Harness Engineering 配置

### 配置文件

| 文件                | 说明             |
| ------------------- | ---------------- |
| `harness.config.ts` | Harness 核心配置 |
| `.harness/evals/`   | 评估规则目录     |

### 当前配置状态

```ts
// harness.config.ts 已配置项
{
  project: 'core-strength-admin',     // ✅ 项目名称
  framework: 'umi4',                   // ✅ 框架类型
  language: 'typescript',              // ✅ 语言
  ui: 'antd',                          // ✅ UI 库

  context: {
    agentsMd: 'docs/AGENTS.md',        // ✅ Agent 指南
    architectureDir: 'docs/architecture', // ✅ 架构目录
    conventionsDir: 'docs/conventions',   // ✅ 规范目录
    skillDir: 'docs/skills',           // ✅ 目录已创建
    adrDir: 'docs/adr',                // ✅ 决策目录
  },

  constraints: {
    importBoundaries: { ... },         // ✅ 导入边界
    goldenPrinciples: [ ... ],         // ✅ 黄金规则
  },

  entropy: {
    evalDir: '.harness/evals',         // ✅ 评估目录
    driftCheck: true,                  // ✅ 漂移检测
  },
}
```

### 待完善项

无（配置已完善）
