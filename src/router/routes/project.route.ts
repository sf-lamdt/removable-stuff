import { ROUTE_NAMES } from '@/common/const/routes'
import { Step2View } from '@/modules/project/step2'
import type { RouteRecordRaw } from 'vue-router'

const ProjectListView = () => import('@/modules/project/list/view/ProjectListView.vue')
const Step1View = () => import('@/modules/project/step1/view/Step1View.vue')
// const Step2View = () => import('@/modules/project/step2/view/Step2View.vue')
const Step3View = () => import('@/modules/project/step3/view/Step3View.vue')
const Step4View = () => import('@/modules/project/step4/view/Step4View.vue')
const Step5View = () => import('@/modules/project/step5/view/Step5View.vue')
const SubmitView = () => import('@/modules/project/submit/view/SubmitView.vue')
const ProjectDetailView = () => import('@/modules/project/detail/view/ProjectDetailView.vue')
const EditProjectView = () => import('@/modules/project/edit/view/EditProjectView.vue')
const EditApprovedView = () => import('@/modules/project/version/view/EditApprovedView.vue')
const VersionHistoryView = () =>
  import('@/modules/project/version-history/view/VersionHistoryView.vue')
const VersionDetailView = () =>
  import('@/modules/project/version-detail/view/VersionDetailView.vue')
const ApprovalHistoryView = () => import('@/modules/approval/history/view/ApprovalHistoryView.vue')
const PlaceholderView = () => import('@/common/components/PlaceholderView.vue')
const ProjectSignboardView = () =>
  import('@/modules/project/signboard/view/ProjectSignboardView.vue')
const ConditionBuilderDemo = () => import('@/modules/project/list/view/ConditionBuilderDemo.vue')

export const projectRoutes: RouteRecordRaw[] = [
  {
    path: 'projects/list',
    name: ROUTE_NAMES.UI_010,
    component: ProjectListView,
    meta: {
      requiresAuth: true,
      title: '工事一覧',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'list', title: '工事一覧' }
      ]
    }
  },
  {
    path: 'projects/new',
    name: ROUTE_NAMES.UI_011,
    component: PlaceholderView,
    meta: {
      requiresAuth: true,
      title: '新規作成',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'new', title: '新規作成' }
      ]
    }
  },
  {
    path: 'projects/create/step1',
    name: ROUTE_NAMES.UI_012,
    component: Step1View,
    meta: {
      requiresAuth: true,
      title: '工事基本情報',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'create', title: '新規作成' },
        { segment: 'step1', title: '工事基本情報' }
      ]
    }
  },
  {
    path: 'projects/create/step2',
    name: ROUTE_NAMES.UI_013,
    component: Step2View,
    meta: {
      requiresAuth: true,
      title: '作業日程',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'create', title: '新規作成' },
        { segment: 'step2', title: '作業日程' }
      ]
    }
  },
  {
    path: 'projects/create/step3',
    name: ROUTE_NAMES.UI_014,
    component: Step3View,
    meta: {
      requiresAuth: true,
      title: 'RA方式選択',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'create', title: '新規作成' },
        { segment: 'step3', title: 'RA方式選択' }
      ]
    }
  },
  {
    path: 'projects/create/step4',
    name: ROUTE_NAMES.UI_015,
    component: Step4View,
    meta: {
      requiresAuth: true,
      title: 'RA前提条件',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'create', title: '新規作成' },
        { segment: 'step4', title: 'RA前提条件' }
      ]
    }
  },
  {
    path: 'projects/create/step5',
    name: ROUTE_NAMES.UI_016_STEP5,
    component: Step5View,
    meta: {
      requiresAuth: true,
      title: '危険源分析',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'create', title: '新規作成' },
        { segment: 'step5', title: '危険源分析' }
      ]
    }
  },
  {
    path: 'projects/detail/:projectCode',
    name: ROUTE_NAMES.UI_016,
    component: ProjectDetailView,
    meta: {
      requiresAuth: true,
      title: '工事詳細',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'detail', title: '工事詳細' }
      ]
    }
  },
  {
    path: 'projects/edit',
    name: ROUTE_NAMES.UI_017,
    component: SubmitView,
    meta: {
      requiresAuth: true,
      title: '申請確認',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'edit', title: '申請確認' }
      ]
    }
  },
  {
    path: 'projects/:projectCode/edit',
    name: ROUTE_NAMES.UI_019,
    component: EditProjectView,
    meta: {
      requiresAuth: true,
      title: '工事編集',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'edit', title: '工事編集' }
      ]
    }
  },
  {
    path: 'projects/:projectCode/version',
    name: ROUTE_NAMES.UI_020,
    component: EditApprovedView,
    meta: {
      requiresAuth: true,
      title: '承認済み工事編集',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'version', title: '承認済み工事編集' }
      ]
    }
  },
  {
    path: 'projects/:projectCode/versions',
    name: ROUTE_NAMES.UI_021,
    component: VersionHistoryView,
    meta: {
      requiresAuth: true,
      title: 'バージョン履歴',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'versions', title: 'バージョン履歴' }
      ]
    }
  },
  {
    path: 'projects/:projectCode/version/:version',
    name: ROUTE_NAMES.UI_022,
    component: VersionDetailView,
    meta: {
      requiresAuth: true,
      title: 'バージョン詳細',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'version', title: 'バージョン詳細' }
      ]
    }
  },
  {
    path: 'approval/history/:projectCode',
    name: ROUTE_NAMES.UI_032,
    component: ApprovalHistoryView,
    meta: {
      requiresAuth: true,
      title: '承認履歴',
      breadcrumbs: [
        { segment: 'approval', title: '承認' },
        { segment: 'history', title: '承認履歴' }
      ]
    }
  },
  {
    path: 'projects/signboard',
    name: ROUTE_NAMES.UI_080,
    component: ProjectSignboardView,
    meta: {
      requiresAuth: true,
      title: '看板管理',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'signboard', title: '看板管理' }
      ]
    }
  },
  {
    path: 'projects/condition-builder-demo',
    name: 'ConditionBuilderDemo',
    component: ConditionBuilderDemo,
    meta: {
      requiresAuth: true,
      title: '検索条件ビルダー - デモ',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'condition-builder-demo', title: '検索条件ビルダー - デモ' }
      ]
    }
  }
]
