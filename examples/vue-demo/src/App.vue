<script setup lang="ts">
/**
 * 根组件 - 侧边栏导航布局
 */
import { HomeFilled, Grid, Monitor } from '@element-plus/icons-vue'
</script>

<template>
  <el-container class="h-screen">
    <!-- 侧边栏 -->
    <el-aside width="240px" class="border-r border-border-light bg-white">
      <div class="flex items-center gap-2 px-5 py-4 border-b border-border-light">
        <el-icon :size="24" color="#409eff">
          <Monitor />
        </el-icon>
        <h1 class="text-lg font-bold text-text-primary m-0">H-Components</h1>
      </div>
      <el-menu
        :default-active="$route.path"
        router
      >
        <el-menu-item index="/">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/components">
          <el-icon><Grid /></el-icon>
          <span>组件预览</span>
        </el-menu-item>
        <el-menu-item index="/Table">
          <el-icon><Grid /></el-icon>
          <span>table</span>
        </el-menu-item>

        <el-menu-item index="/ElMessageBox">
          <el-icon><Grid /></el-icon>
          <span>ElMessageBox</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-main class="bg-gray-50 p-6 overflow-auto">
      <router-view />
    </el-main>
  </el-container>
</template>
