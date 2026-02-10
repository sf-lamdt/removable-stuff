import { ROUTE_NAMES } from '@/common/const/routes'
import type { RouteRecordRaw } from 'vue-router'

const authRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: ROUTE_NAMES.AUTH_LOGIN,
    component: () => import('@/modules/auth/login/view/LoginView.vue')
  },
  {
    path: '/forgot-password',
    name: ROUTE_NAMES.AUTH_FORGOT_PASSWORD,
    component: () => import('@/modules/auth/forgot/view/ForgotPasswordView.vue')
  }
]

export default authRoutes
