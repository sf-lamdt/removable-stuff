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
    path: 'affairs/labor-insurance',
    name: ROUTE_NAMES.SC_02_03, // SC-02-03: GA Dashboard (Labor Insurance)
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
    // UI-051 REMOVED (v6.3): Labor Insurance Search merged into UI-010 (Project List)
    // Route kept for backwards compatibility but component is deprecated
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
      ],
      deprecated: true
    }
  },
  {
    path: 'affairs/labor-insurance/batch',
    name: ROUTE_NAMES.SC_06_02, // SC-06-02: Labor Insurance Batch Reports
    component: LaborInsuranceBatchReportsView,
    meta: {
      requiresAuth: true,
      title: '一括報告',
      allowedRoles: [ROLE_CODES.AFFAIRS, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance', title: '労災保険' },
        { segment: 'batch', title: '一括報告' }
      ]
    }
  },

  {
    path: 'affairs/labor-insurance/export',
    name: ROUTE_NAMES.SC_05_05, // SC-05-05: Personnel by Date Export
    component: PersonnelByDateExportView,
    meta: {
      requiresAuth: true,
      title: '人員一覧エクスポート',
      allowedRoles: [ROLE_CODES.AFFAIRS, ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'affairs', title: '総務' },
        { segment: 'labor-insurance', title: '労災保険' },
        { segment: 'export', title: 'エクスポート' }
      ]
    }
  }
]
