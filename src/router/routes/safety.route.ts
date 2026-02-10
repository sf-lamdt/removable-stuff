import { ROUTE_NAMES } from '@/common/const/routes'
import { ROLE_CODES } from '@/common/const/constants'
import type { RouteRecordRaw } from 'vue-router'

const SafetyDashboardView = () => import('@/modules/safety/dashboard/view/SafetyDashboardView.vue')
const RAMeetingView = () => import('@/modules/safety/ra-meeting/view/RAMeetingView.vue')
const CompletionReminderView = () =>
  import('@/modules/safety/completion-reminder/view/CompletionReminderView.vue')
const RAMasterView = () => import('@/modules/safety/ra-master/view/RAMasterView.vue')
const SafetyReportView = () => import('@/modules/safety/reports/view/SafetyReportView.vue')
const SafetyAnalyticsView = () => import('@/modules/safety/analytics/view/SafetyAnalyticsView.vue')
const PlaceholderView = () => import('@/common/components/PlaceholderView.vue')

export const safetyRoutes: RouteRecordRaw[] = [
  {
    path: 'safety/dashboard',
    name: ROUTE_NAMES.UI_040,
    component: SafetyDashboardView,
    meta: {
      requiresAuth: true,
      title: '安全管理ダッシュボード',
      allowedRoles: [ROLE_CODES.OFFICER],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'dashboard', title: '安全管理ダッシュボード' }
      ]
    }
  },
  {
    path: 'safety/ra-meeting',
    name: ROUTE_NAMES.UI_041,
    component: RAMeetingView,
    meta: {
      requiresAuth: true,
      title: 'RAミーティング実施管理',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'ra-meeting', title: 'RAミーティング実施管理' }
      ]
    }
  },
  {
    path: 'safety/reminder',
    name: ROUTE_NAMES.UI_042,
    component: CompletionReminderView,
    meta: {
      requiresAuth: true,
      title: '完了督促',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'reminder', title: '完了督促' }
      ]
    }
  },
  {
    path: 'safety/ra-master',
    name: ROUTE_NAMES.UI_043,
    component: RAMasterView,
    meta: {
      requiresAuth: true,
      title: 'RAマスタ管理',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'ra-master', title: 'RAマスタ管理' }
      ]
    }
  },
  {
    path: 'safety/search',
    name: ROUTE_NAMES.UI_037,
    component: PlaceholderView,
    meta: {
      requiresAuth: true,
      title: '工事検索',
      allowedRoles: [ROLE_CODES.OFFICER],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'search', title: '工事検索' }
      ]
    }
  },
  {
    path: 'safety/report',
    name: ROUTE_NAMES.UI_044,
    component: SafetyReportView,
    meta: {
      requiresAuth: true,
      title: '安全レポート',
      allowedRoles: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'report', title: '安全レポート' }
      ]
    }
  },
  {
    path: 'safety/analytics',
    name: ROUTE_NAMES.UI_047,
    component: SafetyAnalyticsView,
    meta: {
      requiresAuth: true,
      title: '安全分析',
      allowedRoles: [ROLE_CODES.OFFICER],
      breadcrumbs: [
        { segment: 'safety', title: '安全管理' },
        { segment: 'analytics', title: '安全分析' }
      ]
    }
  }
]
