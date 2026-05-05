export default {
  project: 'core-strength-admin',
  framework: 'umi4',
  language: 'typescript',
  ui: 'antd',

  context: {
    agentsMd: 'docs/AGENTS.md',
    architectureDir: 'docs/architecture',
    conventionsDir: 'docs/conventions',
    skillDir: 'docs/skills',
    adrDir: 'docs/adr',
  },

  constraints: {
    importBoundaries: {
      'src/pages/**': ['src/services', 'src/components', 'src/models'],
      'src/services/**': ['src/utils'],
      'src/components/**': ['src/utils'],
    },
    goldenPrinciples: [
      '禁止手写侧边栏菜单',
      '禁止使用 any',
      '路由必须配置 name',
      'API 必须放在 services',
    ],
  },

  entropy: {
    evalDir: '.harness/evals',
    driftCheck: true,
  },
};
