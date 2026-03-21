import { ROLE_CODES } from '@/common/const/constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import ApprovalHistoryView from '@/modules/approval/history/view/ApprovalHistoryView.vue'
import type { RouteRecordRaw } from 'vue-router'

const ApprovalQueueView = () => import('@/modules/approval/queue/view/ApprovalQueueView.vue')
const ApprovalView = () => import('@/modules/approval/approve/view/ApprovalView.vue')

export const approvalRoutes: RouteRecordRaw[] = [
  {
    path: 'approval/queue',
    name: ROUTE_NAMES.SC_04_01, // SC-04-01: Pending Approval List
    component: ApprovalQueueView,
    meta: {
      requiresAuth: true,
      title: '承認待ちの工事一覧',
      allowedRoles: [ROLE_CODES.APPROVER, ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'approval', title: '承認' },
        { segment: 'queue', title: '承認キュー' }
      ]
    }
  },
  {
    path: 'approval/history',
    name: ROUTE_NAMES.SC_04_03, // SC-04-03: Approval History (from UI-032)
    component: ApprovalHistoryView,
    meta: {
      requiresAuth: true,
      title: '承認履歴',
      allowedRoles: [ROLE_CODES.APPROVER, ROLE_CODES.ADMINISTRATOR, ROLE_CODES.OFFICER],
      breadcrumbs: [
        { segment: 'approval', title: '承認' },
        { segment: 'history', title: '承認履歴' }
      ]
    }
  },
  {
    path: 'approval/own-history',
    name: ROUTE_NAMES.UI_032_OWN, // Own Approval History (for Approver only)
    component: () => import('@/modules/approval/own-history/view/OwnApprovalHistoryView.vue'),
    meta: {
      requiresAuth: true,
      title: '自らの承認履歴',
      allowedRoles: [ROLE_CODES.APPROVER],
      breadcrumbs: [
        { segment: 'approval', title: '承認' },
        { segment: 'own-history', title: '自らの承認履歴' }
      ]
    }
  },
  {
    path: 'approval/:projectCode',
    name: ROUTE_NAMES.SC_04_02, // SC-04-02: Approve/Reject Screen
    component: ApprovalView,
    meta: {
      requiresAuth: true,
      title: '承認/却下',
      allowedRoles: [ROLE_CODES.APPROVER, ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [{ segment: 'approval', title: '承認' }]
    }
  }
]
