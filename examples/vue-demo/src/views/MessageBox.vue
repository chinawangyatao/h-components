<script setup lang="ts">
import {Action, ElMessage, ElMessageBox} from "element-plus";

const handle = ()=>{
  ElMessageBox.alert('This is a message', 'Title', {
    // if you want to disable its autofocus
    // autofocus: false,
    type:'warning',
    appendTo:'#app',
    confirmButtonText: 'OK',
    callback: (action: Action) => {
      ElMessage({
        type: 'info',
        message: `action: ${action}`,
        duration:900000
      })
    },
  })
}
</script>

<template>
<el-button type="primary" @click="handle">打开 messageBox</el-button>
</template>

<style scoped>

</style>
