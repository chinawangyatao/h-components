<script setup lang="ts">
/**
 * 组件预览页 - 展示 @h-components/ui-pc 中的所有组件
 */
import { ref } from 'vue'

const activeTab = ref('overview')
</script>

<template>
  <div class="max-w-5xl mx-auto">
    <div class="bg-white rounded-lg shadow-sm p-8 mb-6">
      <h2 class="text-2xl font-bold text-text-primary mb-2">组件预览</h2>
      <p class="text-text-secondary">
        在此页面预览和调试 <code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm text-primary">@h-components/ui-pc</code> 的所有组件。
      </p>
    </div>

    <el-tabs v-model="activeTab" class="bg-white rounded-lg shadow-sm p-6">
      <el-tab-pane label="总览" name="overview">
        <el-empty description="还没有组件，赶紧去写一个吧！">
          <template #image>
            <div class="text-6xl">🚧</div>
          </template>
          <el-button type="primary">
            开始开发第一个组件
          </el-button>
        </el-empty>
      </el-tab-pane>

      <!-- 后续添加组件后在此增加 tab-pane，例如：-->
      <!--
      <el-tab-pane label="HButton" name="h-button">
        <h-button>示例按钮</h-button>
      </el-tab-pane>
      -->
    </el-tabs>

    <!-- Tailwind CSS 验证区域 -->
    <div class="bg-white rounded-lg shadow-sm p-8 mt-6">
      <h3 class="text-lg font-semibold text-text-primary mb-4">
        TailwindCSS 验证
      </h3>
      <div class="grid grid-cols-5 gap-3 mb-6">
        <div class="h-16 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-medium">Primary</div>
        <div class="h-16 rounded-lg bg-success flex items-center justify-center text-white text-sm font-medium">Success</div>
        <div class="h-16 rounded-lg bg-warning flex items-center justify-center text-white text-sm font-medium">Warning</div>
        <div class="h-16 rounded-lg bg-danger flex items-center justify-center text-white text-sm font-medium">Danger</div>
        <div class="h-16 rounded-lg bg-info flex items-center justify-center text-white text-sm font-medium">Info</div>
      </div>
      <p class="text-sm text-text-secondary">
        以上色块使用 Tailwind <code class="bg-gray-100 px-1 py-0.5 rounded text-xs">@theme</code> 自定义主题色渲染，
        与 Element Plus 主色保持一致。如果能正常显示，说明 TailwindCSS 配置已生效。
      </p>
    </div>
  </div>
</template>
