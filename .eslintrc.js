module.exports = {
  extends: [require.resolve('@umijs/max/eslint')],
  plugins: ['boundaries'],
  settings: {
    'boundaries/elements': [
      { type: 'pages', pattern: 'src/pages/*' },
      { type: 'services', pattern: 'src/services/*' },
      { type: 'components', pattern: 'src/components/*' },
    ],
  },
  rules: {
    'boundaries/element-types': [
      'error',
      {
        default: 'allow',
        rules: [
          {
            from: 'pages',
            disallow: ['services'],
            message: '❌ 页面禁止直接调用 services，请通过 hooks/store 封装',
          },
        ],
      },
    ],
  },
};
