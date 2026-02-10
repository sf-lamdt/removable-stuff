import { ROUTE_NAMES } from '@/common/const/routes'
import { ROLE_CODES } from '@/common/const/constants'
import type { RouteRecordRaw } from 'vue-router'

const PlaceholderView = () => import('@/common/components/PlaceholderView.vue')
const RAMasterView = () => import('@/modules/safety/ra-master/view/RAMasterView.vue')
const RAMAsterAddView = () =>
  import('@/modules/safety/ra-master/view/components/add/RaMasterAddView.vue')
const RAMAsterEditView = () =>
  import('@/modules/safety/ra-master/view/components/edit/RaMasterEditView.vue')
export const raRoutes: RouteRecordRaw[] = [
  {
    path: 'ra/list',
    name: ROUTE_NAMES.UI_027,
    component: PlaceholderView,
    meta: {
      requiresAuth: true,
      title: 'RA一覧',
      allowedRoles: [ROLE_CODES.CONSTRUCTION_MANAGER, ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'ra', title: 'RA管理' },
        { segment: 'list', title: 'RA一覧' }
      ]
    }
  },
  {
    path: 'ra/master',
    name: ROUTE_NAMES.UI_043_RA,
    component: RAMasterView,
    meta: {
      requiresAuth: true,
      title: 'RAマスタ管理',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'ra', title: 'RA管理' },
        { segment: 'master', title: 'RAマスタ管理' }
      ]
    }
  },
  {
    path: 'ra/master/add',
    name: ROUTE_NAMES.UI_090_RA,
    component: RAMAsterAddView,
    meta: {
      requiresAuth: true,
      title: 'RAマスタ管理 -Add -UI90',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'ra', title: 'RA管理' },
        { segment: 'master', title: 'RAマスタ管理' },
        { segment: 'add', title: 'RAマスタ追加' }
      ]
    }
  },
  {
    path: 'ra/master/edit/:id',
    name: ROUTE_NAMES.UI_091_RA,
    component: RAMAsterEditView,
    meta: {
      requiresAuth: true,
      title: 'RAマスタ管理 -Edit -UI91',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'ra', title: 'RA管理' },
        { segment: 'master', title: 'RAマスタ管理' },
        { segment: 'edit', title: 'RAマスタ編集' }
      ]
    }
  }
]
