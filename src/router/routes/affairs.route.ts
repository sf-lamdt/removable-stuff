import { ROUTE_NAMES } from '@/common/const/routes'
import { ROLE_CODES } from '@/common/const/constants'
import type { RouteRecordRaw } from 'vue-router'

const PlaceholderView = () => import('@/common/components/PlaceholderView.vue')
const LaborInsuranceSearchView = () =>
  import('@/modules/affairs/laborinsurance/search/view/LaborInsuranceSearchView.vue')
const LaborInsuranceDashboardView = () =>
  import('@/modules/affairs/laborinsurance/dashboard/view/LaborInsuranceDashboardView.vue')
const LaborInsuranceBatchReportsView = () =>
  import('@/modules/affairs/laborinsurance/batchreports/view/LaborInsuranceBatchReportsView.vue')
const PersonnelByDateExportView = () =>
  import('@/modules/affairs/laborinsurance/export/view/PersonnelExportView.vue')

export const affairsRoutes: RouteRecordRaw[] = [
  {
    path: 'affairs/insurance-list',
    name: ROUTE_NAMES.UI_048,
    component: PlaceholderView,
    meta: {
      requiresAuth: true,
      title: '保険対象一覧',
      allowedRoles: [ROLE_CODES.AFFAIRS],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'insurance-list', title: '保険対象一覧' }
      ]
    }
  },
  {
    path: 'affairs/labor-insurance',
    name: ROUTE_NAMES.UI_050,
    component: LaborInsuranceDashboardView,
    meta: {
      requiresAuth: true,
      title: '労災保険ダッシュボード',
      allowedRoles: [ROLE_CODES.AFFAIRS],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance', title: '労災保険' }
      ]
    }
  },
  {
    path: 'affairs/insurance-application',
    name: ROUTE_NAMES.UI_049,
    component: PlaceholderView,
    meta: {
      requiresAuth: true,
      title: '保険申請',
      allowedRoles: [ROLE_CODES.AFFAIRS],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'insurance-application', title: '保険申請' }
      ]
    }
  },
  {
    path: 'affairs/labor-insurance-report',
    name: ROUTE_NAMES.UI_056,
    component: PlaceholderView,
    meta: {
      requiresAuth: true,
      title: '労働保険報告',
      allowedRoles: [ROLE_CODES.AFFAIRS],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance-report', title: '労働保険報告' }
      ]
    }
  },
  {
    path: 'affairs/labor-insurance/list',
    name: ROUTE_NAMES.UI_051,
    component: LaborInsuranceSearchView,
    meta: {
      requiresAuth: true,
      title: '労災保険一覧',
      allowedRoles: [ROLE_CODES.AFFAIRS, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance', title: '労災保険' },
        { segment: 'list', title: '検索・一覧' }
      ]
    }
  },
  {
    path: 'affairs/labor-insurance/batch',
    name: ROUTE_NAMES.UI_053,
    component: LaborInsuranceBatchReportsView,
    meta: {
      requiresAuth: true,
      title: '一括報告',
      allowedRoles: [ROLE_CODES.AFFAIRS],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance', title: '労災保険' },
        { segment: 'batch', title: '一括報告' }
      ]
    }
  },

  {
    path: 'affairs/labor-insurance/export',
    name: ROUTE_NAMES.UI_054,
    component: PersonnelByDateExportView,
    meta: {
      requiresAuth: true,
      title: '人員一覧エクスポート',
      allowedRoles: [ROLE_CODES.AFFAIRS],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance', title: '労災保険' },
        { segment: 'export', title: 'エクスポート' }
      ]
    }
  }
]
