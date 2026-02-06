import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // 开发时直接指向组件库源码，修改即时热更新，不用每次 rebuild
      '@h-components/ui-pc': resolve(__dirname, '../../packages/ui-pc/src/index.ts'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  css: {
    preprocessorOptions: {
      scss: {},
    },
  },
})
