import tailwindcss from '@tailwindcss/vite' // 追加
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  build: {
    chunkSizeWarningLimit: 600, // dnd-kit の導入後に 509 kB。超えたらコード分割を検討する
    emptyOutDir: true,
    outDir: '../dist',
  },
  plugins: [
    tanstackRouter({
      generatedRouteTree: resolve(
        import.meta.dirname,
        './src/routeTree.gen.ts',
      ),
      routeFileIgnorePattern: '((\\.|/)(test|spec))|\\.stories\\.',
      // 💡 2. import.meta.dirname（このファイルがある場所）を基準に、絶対パスに変換する
      routesDirectory: resolve(import.meta.dirname, './src/routes'),
    }),
    react(),
    tailwindcss(),
  ],
  preview: {
    port: 5301,
    strictPort: true,
  },
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
      '@functions': resolve(import.meta.dirname, './functions'),
    },
  },
  root: './src', // Reactのソースコードの場所
  server: {
    port: 5300,
    proxy: {
      '/api': {
        changeOrigin: true,
        target: 'http://localhost:5302', // Wrangler Pagesのデフォルトポート
      },
    },
  },
  test: {
    coverage: {
      clean: true,
      exclude: [
        '**/*.test.{ts,tsx}',
        'src/main.tsx',
        'src/test/**.{ts,tsx}',
        'src/routeTree.gen.ts',
        'functions/schemas/**',
        'functions/constants/**',
        'functions/test/**',
        'extension/src/constants/**',
      ],
      include: [
        'src/**/*.{ts,tsx}',
        'functions/**/*.{ts,tsx}',
        'extension/**/*.{ts,tsx}',
        'shared/lib/**/*.{ts,tsx}',
        'shared/components/**/*.{ts,tsx}',
      ],
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
    environment: 'jsdom',
    globals: true,

    include: [
      'src/**/*.test.{ts,tsx}',
      'functions/**/*.test.{ts,tsx}',
      'extension/**/*.test.{ts,tsx}',
      'shared/lib/**/*.test.{ts,tsx}',
      'shared/components/**/*.test.{ts,tsx}',
    ],

    pool: 'vmThreads',

    root: resolve(import.meta.dirname, '.'),

    setupFiles: ['src/test/setup.ts', 'extension/src/test/setup.ts'],
  },
})
