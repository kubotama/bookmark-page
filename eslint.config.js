import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import perfectionist from 'eslint-plugin-perfectionist'
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      '.wrangler/**',
      'coverage/**',
      'extension/dist-extension/',
      'extension/dist/',
    ],
  },
  {
    // 解析対象にするファイル
    files: [
      'extension/**/*.{ts,tsx}',
      'functions/**/*.{ts,tsx}',
      'shared/**/*.{ts,tsx}',
      'src/**/*.{ts,tsx}',
      'vite.config.ts',
      'vite.config.extension.ts',
    ],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      'react-hooks': reactHooks,
    },
    rules: {
      // 開発を円滑にしつつ、最低限の品質を保つルール
      ...tsPlugin.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'warn', // anyは警告（徐々に無くしていくため）
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_' },
      ], // _で始まる変数は未使用でも許容
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/rules-of-hooks': 'error',
    },
  },
  perfectionist.configs['recommended-natural'],
]
