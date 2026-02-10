import type { RouteRecordRaw } from 'vue-router'
import { dashboardRoutes } from './routes/dashboard.route'
import { projectRoutes } from './routes/project.route'
import { raRoutes } from './routes/ra.route'
import { approvalRoutes } from './routes/approval.route'
import { safetyRoutes } from './routes/safety.route'
import { affairsRoutes } from './routes/affairs.route'
import { adminRoutes } from './routes/admin.route'
import { organizationRoutes } from './routes/organization.route'
import { productRoutes } from './routes/product.route'

const MainLayout = () => import('@/common/layouts/MainLayout.vue')

const mainRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: MainLayout,
    children: [
      ...dashboardRoutes,
      ...projectRoutes,
      ...raRoutes,
      ...approvalRoutes,
      ...safetyRoutes,
      ...affairsRoutes,
      ...adminRoutes,
      ...organizationRoutes,
      ...productRoutes
    ]
  }
]

export default mainRoutes
