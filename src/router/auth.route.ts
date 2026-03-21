import { ROUTE_NAMES } from '@/common/const/routes'
import type { RouteRecordRaw } from 'vue-router'

const authRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: ROUTE_NAMES.AUTH_LOGIN,
    component: () => import('@/modules/auth/login/view/LoginView.vue')
  }
]

export default authRoutes
