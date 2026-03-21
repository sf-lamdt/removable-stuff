import { ROUTE_NAMES } from '@/common/const/routes'
import { ROLE_CODES } from '@/common/const/constants'
import type { RouteRecordRaw } from 'vue-router'

const PlaceholderView = () => import('@/common/components/PlaceholderView.vue')
const RATemplateView = () => import('@/modules/admin/ra-templates/view/RATemplateView.vue')
const TemplateUploadView = () =>
  import('@/modules/admin/template-upload/view/TemplateUploadView.vue')
const ExcelImportView = () => import('@/modules/adminsystem/excelImport/view/ExcelImportView.vue')
const ExcelExportView = () => import('@/modules/adminsystem/excelexport/view/ExcelExportView.vue')
const UserManagerView = () =>
  import('@/modules/adminsystem/usermanager/view/UserManagementView.vue')
const SystemSettingsView = () =>
  import('@/modules/adminsystem/systemsettings/view/SystemSettingsView.vue')
const AdminDashboardView = () =>
  import('@/modules/adminsystem/admindashboard/view/AdminDashboardView.vue')
const MasterSyncView = () => import('@/modules/adminsystem/master-sync/view/MasterSyncView.vue')

export const adminRoutes: RouteRecordRaw[] = [
  {
    path: 'admin',
    name: ROUTE_NAMES.SC_07_01, // SC-07-01: Admin Dashboard
    component: AdminDashboardView,
    meta: {
      requiresAuth: true,
      title: '管理者ダッシュボード',
      // No allowedRoles restriction - all authenticated users can access
      // Admin/non-admin logic is handled inside the component
      allowedRoles: [
        ROLE_CODES.ADMINISTRATOR,
        ROLE_CODES.OFFICER,
        ROLE_CODES.APPROVER,
        ROLE_CODES.AFFAIRS,
        ROLE_CODES.INPUT_USER,
        ROLE_CODES.CONSTRUCTION_MANAGER
      ],
      breadcrumbs: [{ segment: 'admin', title: '管理者' }]
    }
  },
  {
    path: 'admin/ra-templates',
    name: ROUTE_NAMES.UI_045, // REMOVED: No FR exists
    component: RATemplateView,
    meta: {
      requiresAuth: true,
      title: 'RAテンプレート管理',
      allowedRoles: [ROLE_CODES.ADMINISTRATOR, ROLE_CODES.OFFICER],
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'ra-templates', title: 'RAテンプレート管理' }
      ]
    }
  },
  {
    path: 'admin/template-upload/:templateId?',
    name: ROUTE_NAMES.UI_046, // REMOVED: No FR exists
    component: TemplateUploadView,
    meta: {
      requiresAuth: true,
      title: 'テンプレートアップロード',
      allowedRoles: [ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'template-upload', title: 'テンプレートアップロード' }
      ]
    }
  },
  {
    path: 'admin/users',
    name: ROUTE_NAMES.SC_07_02, // SC-07-02: User Create/Edit
    component: UserManagerView,
    meta: {
      requiresAuth: true,
      title: 'ユーザー管理',
      allowedRoles: [ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'users', title: 'ユーザー管理' }
      ]
    }
  },
  {
    path: 'admin/settings',
    name: ROUTE_NAMES.UI_062, // MERGED: Into Admin Dashboard
    component: SystemSettingsView,
    meta: {
      requiresAuth: true,
      title: 'システム設定',
      allowedRoles: [ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'settings', title: 'システム設定' }
      ]
    }
  },
  {
    path: 'admin/master-sync',
    name: ROUTE_NAMES.SC_07_03, // SC-07-03: External Master Data Sync
    component: MasterSyncView,
    meta: {
      requiresAuth: true,
      title: '外部マスターデータ同期',
      allowedRoles: [ROLE_CODES.ADMINISTRATOR],
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'master-sync', title: 'マスタ同期' }
      ]
    }
  },
  {
    path: 'admin/excel-import',
    name: ROUTE_NAMES.UI_071, // MERGED: Into Admin Dashboard
    component: ExcelImportView,
    meta: {
      requiresAuth: true,
      title: 'Excelインポート',
      allowedRoles: [
        ROLE_CODES.ADMINISTRATOR,
        ROLE_CODES.CONSTRUCTION_MANAGER,
        ROLE_CODES.APPROVER,
        ROLE_CODES.OFFICER
      ],
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'excel-import', title: 'Excelインポート' }
      ]
    }
  },
  {
    path: 'admin/excel-export',
    name: ROUTE_NAMES.UI_070, // MERGED: Into Admin Dashboard
    component: ExcelExportView,
    meta: {
      requiresAuth: true,
      title: 'Excelエクスポート',
      breadcrumbs: [
        { segment: 'admin', title: '管理者' },
        { segment: 'excel-export', title: 'Excelエクスポート' }
      ]
    }
  }
]
