module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es6: true // 额外支持新的 ES6 全局变量
  },
  globals: {},
  plugins: ['prettier'],
  extends: ['@zto/eslint-config-zto/ts-vue'],
  rules: {
    'prettier/prettier': ['warn'],
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    'no-console': 'off',
    'import/no-extraneous-dependencies': 'off',
    complexity: ['error', 15], // 将最大复杂度提高到15
    // 禁用不安全参数检查
    '@typescript-eslint/no-unsafe-argument': 'off'
  },
  parser: 'vue-eslint-parser',
  parserOptions: {
    parser: '@typescript-eslint/parser',
    project: './tsconfig.json'
  },
  overrides: [
    {
      extends: ['plugin:@typescript-eslint/disable-type-checked'],
      files: ['./**/*.js']
    }
  ]
}
