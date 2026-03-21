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
const PlaceholderView = () => import('@/common/components/PlaceholderView.vue')
const ProjectSignboardView = () =>
  import('@/modules/project/signboard/view/ProjectSignboardView.vue')
const ConditionBuilderDemo = () => import('@/modules/project/list/view/ConditionBuilderDemo.vue')

export const projectRoutes: RouteRecordRaw[] = [
  {
    path: 'projects/list',
    name: ROUTE_NAMES.SC_03_01, // SC-03-01: Project Search & List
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
    name: ROUTE_NAMES.UI_011, // REMOVED: Merged into project list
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
    name: ROUTE_NAMES.SC_03_02, // SC-03-02: Step 1 - Project Basic Info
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
    name: ROUTE_NAMES.SC_03_03, // SC-03-03: Step 2 - Work Schedule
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
    name: ROUTE_NAMES.SC_03_04, // SC-03-04: Step 3 - RA Mode Decision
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
    name: ROUTE_NAMES.SC_03_05, // SC-03-05: Step 4 - RA Precondition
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
    name: ROUTE_NAMES.SC_03_06, // SC-03-06: Step 5 - RA Hazard Analysis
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
    path: 'projects/edit',
    name: ROUTE_NAMES.SC_03_07, // SC-03-07: Submit Confirmation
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
    path: 'projects/signboard',
    name: ROUTE_NAMES.SC_05_06, // SC-05-06: Koji Kanban Template Mgmt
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
  },
  {
    path: 'projects/detail/:projectCode',
    name: ROUTE_NAMES.SC_03_08, // SC-03-08: Project Detail View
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
    path: 'projects/:projectCode/edit',
    name: ROUTE_NAMES.SC_03_09, // SC-03-09: Edit Draft/Awaiting Project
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
    name: ROUTE_NAMES.SC_03_10, // SC-03-10: Edit Approved Project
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
    name: ROUTE_NAMES.UI_021, // REMOVED: DL-03-02 Version History Modal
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
    name: ROUTE_NAMES.UI_022, // REMOVED: Merged into DL-03-02
    component: VersionDetailView,
    meta: {
      requiresAuth: true,
      title: 'バージョン詳細',
      breadcrumbs: [
        { segment: 'projects', title: '工事管理' },
        { segment: 'version', title: 'バージョン詳細' }
      ]
    }
  }
]
