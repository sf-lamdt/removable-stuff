/**
 * Organization routes
 */

import { ROLE_CODES } from '@/common/const/constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { RouteRecordRaw } from 'vue-router'

const OrgHierarchyView = () => import('@/modules/organization/hierarchy/view/OrgHierarchyView.vue')

export const organizationRoutes: RouteRecordRaw[] = [
  {
    path: 'organization/hierarchy',
    name: ROUTE_NAMES.UI_033,
    component: OrgHierarchyView,
    meta: {
      requiresAuth: true,
      title: '組織階層・承認ルート確認',
      allowedRoles: [ROLE_CODES.ADMINISTRATOR, ROLE_CODES.OFFICER],
      breadcrumbs: [
        { segment: 'organization', title: '組織管理' },
        { segment: 'hierarchy', title: '組織階層・承認ルート確認' }
      ]
    }
  }
]
