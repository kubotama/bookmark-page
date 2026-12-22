import tailwindcss from '@tailwindcss/vite' // 追加
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'
import { defineConfig } from 'vitest/config'

const copyManifest = () => {
  return {
    closeBundle() {
      try {
        mkdirSync(resolve(import.meta.dirname, 'extension/dist-extension'), {
          recursive: true,
        })
        const manifest = readFileSync(
          resolve(import.meta.dirname, 'extension/manifest.json'),
          'utf-8',
        )
        writeFileSync(
          resolve(
            import.meta.dirname,
            'extension/dist-extension/manifest.json',
          ),
          manifest,
        )
      } catch (e) {
        console.error(`Manifest copy failed: ${e}`)
      }
    },
    name: 'copy-manifest',
  }
}

export default defineConfig({
  build: {
    emptyOutDir: true,
    outDir: resolve(import.meta.dirname, 'extension/dist-extension'), // 出力先
    rollupOptions: {
      input: {
        popup: resolve(import.meta.dirname, 'extension/index.html'),
      },
    },
  },
  plugins: [react(), tailwindcss(), copyManifest()],
  root: resolve(import.meta.dirname, 'extension'), // 💡 ルートからの相対パスに指定
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
})
