import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

/**
 * @h-components/ui-pc 组件库构建配置
 * 使用 Vite Library Mode 打包，输出 ESM + CJS 双格式
 */
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    dts({
      include: ['src/**/*.ts', 'src/**/*.vue'],
      outDir: 'dist',
      // 将类型声明打平到 dist 根目录
      tsconfigPath: './tsconfig.json',
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: {
        // 全局 SCSS 变量注入（按需开启）
        // additionalData: `@use "@/styles/variables" as *;`,
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'HComponentsUiPc',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    rollupOptions: {
      // 外部化：不打包进组件库的依赖
      external: ['vue', 'element-plus', '@element-plus/icons-vue'],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus',
          '@element-plus/icons-vue': 'ElementPlusIconsVue',
        },
      },
    },
    // 所有组件的 CSS 合并到一个文件
    cssCodeSplit: false,
  },
})
