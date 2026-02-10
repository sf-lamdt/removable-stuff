import { ROUTE_NAMES } from '@/common/const/routes'
import type { RouteRecordRaw } from 'vue-router'

const DashboardHomeView = () => import('@/modules/dashboard/home/view/DashboardView.vue')

export const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: '',
    redirect: { name: ROUTE_NAMES.DASHBOARD }
  },
  {
    path: 'dashboard',
    name: ROUTE_NAMES.DASHBOARD,
    component: DashboardHomeView,
    meta: {
      requiresAuth: true,
      title: 'ホーム'
    }
  }
]
