import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/components',
    name: 'Components',
    component: () => import('../views/ComponentsView.vue'),
  },
    {
        path: '/Table',
        name: 'Table',
        component: () => import('../views/Table.vue'),
    },{
        path: '/ElMessageBox',
        name: 'ElMessageBox',
        component: () => import('../views/MessageBox.vue'),
    },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
