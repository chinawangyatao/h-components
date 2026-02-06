<script setup lang="ts">
/**
 * 首页 - 项目介绍与快速入口
 */
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const switchVal = ref(true)
const rateVal = ref(4)

const techStack = [
  { name: 'Vue 3', desc: 'Composition API + script setup', version: 'v3.5+', tagType: 'success' as const },
  { name: 'Element Plus', desc: '企业级 UI 组件库', version: 'v2.13+', tagType: '' as const },
  { name: 'TailwindCSS', desc: '原子化 CSS 框架', version: 'v4.0+', tagType: 'warning' as const },
]

const openDocs = () => {
  ElMessage.info('文档站尚未搭建，敬请期待！')
}
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <!-- 欢迎卡片 -->
    <div class="bg-white rounded-lg shadow-sm p-8 mb-6">
      <h2 class="text-2xl font-bold text-text-primary mb-2">
        欢迎使用 H-Components 组件预览
      </h2>
      <p class="text-text-secondary text-base leading-relaxed mb-6">
        这是 <code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm text-primary">@h-components/ui-pc</code>
        的开发调试环境。基于 Element Plus 二次封装，使用 TailwindCSS + SCSS 构建样式体系。
      </p>
      <div class="flex gap-3">
        <router-link to="/components">
          <el-button type="primary" size="large">
            查看组件
          </el-button>
        </router-link>
        <el-button size="large" @click="openDocs">
          查看文档
        </el-button>
      </div>
    </div>

    <!-- 技术栈信息 -->
    <div class="grid grid-cols-3 gap-4">
      <div
        v-for="item in techStack"
        :key="item.name"
        class="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition-shadow"
      >
        <div class="text-lg font-semibold text-text-primary mb-1">{{ item.name }}</div>
        <div class="text-sm text-text-secondary">{{ item.desc }}</div>
        <el-tag class="mt-3" :type="item.tagType" size="small">{{ item.version }}</el-tag>
      </div>
    </div>

    <!-- Element Plus 验证区域 -->
    <div class="bg-white rounded-lg shadow-sm p-8 mt-6">
      <h3 class="text-lg font-semibold text-text-primary mb-4">
        Element Plus 环境验证
      </h3>
      <div class="flex flex-wrap items-center gap-3">
        <el-button>默认按钮</el-button>
        <el-button type="primary">主要按钮</el-button>
        <el-button type="success">成功按钮</el-button>
        <el-button type="warning">警告按钮</el-button>
        <el-button type="danger">危险按钮</el-button>
        <el-button type="info">信息按钮</el-button>
      </div>
      <el-divider />
      <div class="flex items-center gap-4">
        <el-switch v-model="switchVal" active-text="开" inactive-text="关" />
        <el-rate v-model="rateVal" />
        <el-tag>标签</el-tag>
        <el-tag type="success">成功</el-tag>
        <el-tag type="warning">警告</el-tag>
      </div>
    </div>
  </div>
</template>
