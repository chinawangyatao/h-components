import type { App, Plugin } from 'vue'

// 导入样式（构建时会提取到 dist/style.css）
import './styles/tailwind.css'
import './styles/index.scss'

// 导入所有组件
import * as components from './components'

/**
 * 全量注册插件
 * 使用方式: app.use(HComponentsUiPc)
 */
const install: Plugin = (app: App) => {
  Object.entries(components).forEach(([name, component]) => {
    if (typeof component === 'object' && component !== null && 'install' in component) {
      app.use(component as Plugin)
    } else {
      app.component(name, component as Parameters<App['component']>[1])
    }
  })
}

// 导出所有组件（支持按需引入）
export * from './components'

// 导出组合式函数
export * from './composables'

// 导出工具函数
export * from './utils'

// 导出 hooks
export * from "./hooks"

// 默认导出安装方法（支持 app.use() 全量注册）
export default { install }
