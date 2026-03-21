/**
 * CONTROLLER — App Shell (P-08-00)
 *
 * Manages all App Shell state:
 * - User authentication (fetch, store)
 * - Font size preference (localStorage)
 * - Left menu visibility (RBAC)
 * - Menu counts (badges)
 * - Drawer open/close
 * - Logout confirmation dialog
 * - Session timeout modal
 */

import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { STORAGE_KEYS } from '@/common/const/constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import { clearApiAuthToken } from '@/config/api'
import type { AppShellUser, FontSize, AppShellMenuItem, MenuItemId } from '../entities/entities'
import { ROLE_DISPLAY_LABELS } from '../entities/entities'
import createCurrentUserRepository from '@/api/auth/me/repository'
import createFetchCurrentUserUseCase from '../usecases/fetch-current-user.usecase'
import createLogoutRepository from '@/api/auth/logout/repository'
import createLogoutUseCase from '@/modules/auth/logout/usecases/logout.usecase'
import { isMockEnabled } from '@/common/utils/mock'
import { mockMenuCountsDefault } from '../mock/app-shell.mock'

// ==================== Repository + UseCase ====================

const currentUserRepo = createCurrentUserRepository()
const fetchCurrentUserUseCase = createFetchCurrentUserUseCase(currentUserRepo)
const logoutRepo = createLogoutRepository()
const logoutUseCase = createLogoutUseCase(logoutRepo)

// ==================== Font Size ====================

const FONT_SIZE_STORAGE_KEY = 'user_font_size'
const FONT_SIZE_DEFAULT: FontSize = 'medium'

// ==================== Controller ====================

export const useAppShellController = () => {
  const router = useRouter()
  const userStore = useUserStore()

  // ==================== User State ====================
  const user = ref<AppShellUser | null>(null)
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)

  // ==================== UI State ====================
  const fontSize = ref<FontSize>(FONT_SIZE_DEFAULT)
  const isMenuExpanded = ref(true)
  const isMobileDrawerOpen = ref(false)
  const showLogoutDialog = ref(false)
  const showSessionTimeoutModal = ref(false)
  const isLogoutLoading = ref(false)

  // ==================== Menu Counts (badges) ====================
  // TODO: Replace mock counts with real API calls when endpoints are available
  const pendingApprovalCount = ref(0)
  const raMeetingCount = ref(0)

  // ==================== Computed: User ====================

  const userRole = computed(() => user.value?.userRole ?? null)

  const userRoleText = computed(() => {
    const role = userRole.value
    if (!role) return ''
    return ROLE_DISPLAY_LABELS[role] ?? ''
  })

  // ==================== Computed: Role Flags ====================

  const isPic = computed(() => userRole.value === 'INPUT_USER')
  const isConstructionManager = computed(() => userRole.value === 'CONSTRUCTION_MANAGER')
  const isApprover = computed(() => userRole.value === 'APPROVER')
  const isOfficer = computed(() => userRole.value === 'OFFICER')
  const isGeneralAffairs = computed(() => userRole.value === 'AFFAIRS')
  const isAdministrator = computed(() => userRole.value === 'ADMINISTRATOR')

  // ==================== Computed: Menu Visibility (RBAC) ====================

  const canViewProjectList = computed(() => !!userRole.value)

  const canViewApprovalQueue = computed(() => {
    const role = userRole.value
    return role === 'APPROVER' || role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewApprovalHistory = computed(() => {
    const role = userRole.value
    return role === 'APPROVER' || role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewApprovalRouteSettings = computed(() => {
    const role = userRole.value
    return role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewRAMeeting = computed(() => {
    const role = userRole.value
    return role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewCompletionReminder = computed(() => {
    const role = userRole.value
    return role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewRAMaster = computed(() => {
    const role = userRole.value
    return role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewSafetyReport = computed(() => {
    const role = userRole.value
    return role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewKanbanTemplate = computed(() => {
    const role = userRole.value
    return role === 'OFFICER' || role === 'ADMINISTRATOR'
  })

  const canViewInsurance = computed(() => {
    const role = userRole.value
    return role === 'ADMINISTRATOR'
  })

  const canViewPersonnelList = computed(() => {
    const role = userRole.value
    return role === 'AFFAIRS' || role === 'ADMINISTRATOR'
  })

  const canViewBulkReport = computed(() => {
    const role = userRole.value
    return role === 'AFFAIRS' || role === 'ADMINISTRATOR'
  })

  const canViewAdmin = computed(() => {
    const role = userRole.value
    return role === 'ADMINISTRATOR'
  })

  const canViewSafetyAnalytics = computed(() => false) // Deferred Phase 2

  // ==================== Computed: Menu Items ====================

  const menuItems = computed<AppShellMenuItem[]>(() => {
    const role = userRole.value

    const items: AppShellMenuItem[] = [
      // ホーム
      {
        id: 'menu_home',
        title: 'ダッシュボード',
        routeName: ROUTE_NAMES.DASHBOARD,
        icon: 'mdi-home',
        visible: true
      },
      // 工事一覧
      {
        id: 'menu_projects',
        title: '工事一覧',
        routeName: ROUTE_NAMES.SC_03_01,
        icon: 'mdi-format-list-bulleted',
        visible: canViewProjectList.value
      },
      // 承認待ち
      {
        id: 'menu_approval',
        title: '承認待ち',
        routeName: ROUTE_NAMES.SC_04_01,
        icon: 'mdi-check-circle',
        visible: canViewApprovalQueue.value,
        badge:
          pendingApprovalCount.value > 0
            ? { count: pendingApprovalCount.value, color: 'error' }
            : undefined
      },
      // 承認履歴
      {
        id: 'menu_history',
        title: '承認履歴',
        routeName: ROUTE_NAMES.SC_04_03,
        icon: 'mdi-history',
        visible: canViewApprovalHistory.value
      },
      // 承認ルート確認
      {
        id: 'menu_route',
        title: '承認ルート確認',
        routeName: ROUTE_NAMES.SC_04_04,
        icon: 'mdi-check-circle',
        visible: canViewApprovalRouteSettings.value
      },
      // RAミーティング
      {
        id: 'menu_ra_meeting',
        title: 'RAミーティング',
        routeName: ROUTE_NAMES.SC_05_01,
        icon: 'mdi-shield-check',
        visible: canViewRAMeeting.value,
        badge:
          raMeetingCount.value > 0 ? { count: raMeetingCount.value, color: 'warning' } : undefined
      },
      // 完了督促
      {
        id: 'menu_reminder',
        title: '完了督促',
        routeName: ROUTE_NAMES.SC_05_02,
        icon: 'mdi-bell-alert',
        visible: canViewCompletionReminder.value
      },
      // RAマスタ管理
      {
        id: 'menu_ra_master',
        title: 'RAマスタ管理',
        routeName: ROUTE_NAMES.SC_05_03,
        icon: 'mdi-database',
        visible: canViewRAMaster.value
      },
      // 安全レポート
      {
        id: 'menu_safety_report',
        title: '安全レポート',
        routeName: ROUTE_NAMES.SC_05_04,
        icon: 'mdi-file-document',
        visible: canViewSafetyReport.value
      },
      // 看板テンプレート
      {
        id: 'menu_kanban',
        title: '看板テンプレート',
        routeName: ROUTE_NAMES.SC_05_06,
        icon: 'mdi-clipboard-text',
        visible: canViewKanbanTemplate.value
      },
      // 保険管理
      {
        id: 'menu_insurance',
        title: '保険管理',
        routeName: ROUTE_NAMES.SC_02_03,
        icon: 'mdi-shield-plus',
        visible: canViewInsurance.value
      },
      // 日付別人員一覧
      {
        id: 'menu_personnel',
        title: '日付別人員一覧',
        routeName: ROUTE_NAMES.SC_05_05,
        icon: 'mdi-calendar-account',
        visible: canViewPersonnelList.value
      },
      // 一括報告生成
      {
        id: 'menu_batch_report',
        title: '一括報告生成',
        routeName: ROUTE_NAMES.SC_06_02,
        icon: 'mdi-file-multiple',
        visible: canViewBulkReport.value
      },
      // 管理
      {
        id: 'menu_admin',
        title: '管理',
        routeName: ROUTE_NAMES.SC_07_01,
        icon: 'mdi-cog',
        visible: canViewAdmin.value
      },
      // マスタ同期
      {
        id: 'menu_sync',
        title: 'マスタ同期',
        routeName: ROUTE_NAMES.SC_07_03,
        icon: 'mdi-database-sync',
        visible: canViewAdmin.value
      }
    ]

    // Filter by role: PIC/CM only see home + projects
    if (role === 'INPUT_USER' || role === 'CONSTRUCTION_MANAGER') {
      return items.filter((item) => ['menu_home', 'menu_projects'].includes(item.id))
    }

    // GA sees home (= GA Dashboard) + projects + personnel + batch
    if (role === 'AFFAIRS') {
      return items.filter((item) =>
        ['menu_home', 'menu_projects', 'menu_personnel', 'menu_batch_report'].includes(item.id)
      )
    }

    return items
  })

  // ==================== Computed: Home Route ====================

  const homeRoute = computed(() => {
    const role = userRole.value
    switch (role) {
      case 'OFFICER':
        return { name: ROUTE_NAMES.SC_02_02 }
      case 'AFFAIRS':
        return { name: ROUTE_NAMES.SC_02_03 }
      case 'ADMINISTRATOR':
        return { name: ROUTE_NAMES.DASHBOARD }
      default:
        return { name: ROUTE_NAMES.DASHBOARD }
    }
  })

  // GA special case: ホーム label
  const homeLabel = computed(() => {
    const role = userRole.value
    if (role === 'AFFAIRS') return '保険管理(ダッシュボード)'
    return 'ダッシュボード'
  })

  // ==================== Actions: User ====================

  const initializeUser = async (): Promise<void> => {
    isLoading.value = true
    errorMessage.value = null
    try {
      const appUser = await fetchCurrentUserUseCase.execute()
      user.value = appUser

      // Sync to user store for cross-app access
      userStore.setUserData({
        userId: appUser.userId,
        fullName: appUser.fullName,
        email: appUser.email,
        roles: [appUser.userRole],
        roleDisplay: ROLE_DISPLAY_LABELS[appUser.userRole] ?? '',
        departmentCode: appUser.deptCode,
        departmentName: appUser.deptName,
        redirectTo: ''
      })

      // Load mock counts for now
      if (isMockEnabled()) {
        const mockCounts = mockMenuCountsDefault
        pendingApprovalCount.value = mockCounts.pendingApproval
        raMeetingCount.value = mockCounts.raMeeting
      }
    } catch (err) {
      errorMessage.value =
        err instanceof Error ? err.message : 'ユーザー情報の取得に失敗しました。'
    } finally {
      isLoading.value = false
    }
  }

  // ==================== Actions: Font Size ====================

  const initializeFontSize = (): void => {
    const saved = localStorage.getItem(FONT_SIZE_STORAGE_KEY) as FontSize | null
    if (saved && ['small', 'medium', 'large'].includes(saved)) {
      fontSize.value = saved
    }
  }

  const handleFontSizeChange = (newSize: FontSize): void => {
    fontSize.value = newSize
    localStorage.setItem(FONT_SIZE_STORAGE_KEY, newSize)
  }

  // ==================== Actions: Drawer ====================

  const toggleMenu = (): void => {
    isMenuExpanded.value = !isMenuExpanded.value
  }

  const toggleMobileDrawer = (): void => {
    isMobileDrawerOpen.value = !isMobileDrawerOpen.value
  }

  // ==================== Actions: Logout ====================

  const openLogoutDialog = (): void => {
    showLogoutDialog.value = true
  }

  const closeLogoutDialog = (): void => {
    showLogoutDialog.value = false
  }

  const doLogout = async (): Promise<void> => {
    showLogoutDialog.value = false
    isLogoutLoading.value = true

    try {
      await logoutUseCase.execute()
    } catch {
      // Graceful: always clear local state even if API fails
    } finally {
      // Order: store → localStorage → Axios header → router
      userStore.clearUserData()
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.USER)
      clearApiAuthToken()

      isLogoutLoading.value = false
      router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
    }
  }

  // ==================== Actions: Session Timeout ====================

  const showSessionTimeout = (): void => {
    showSessionTimeoutModal.value = true
  }

  const closeSessionTimeoutModal = (): void => {
    showSessionTimeoutModal.value = false
  }

  // ==================== Return ====================

  return {
    // User
    user,
    userRole,
    userRoleText,
    isLoading,
    errorMessage,
    initializeUser,

    // Font size
    fontSize,
    initializeFontSize,
    handleFontSizeChange,

    // Drawer
    isMenuExpanded,
    isMobileDrawerOpen,
    toggleMenu,
    toggleMobileDrawer,

    // Menu
    menuItems,
    homeRoute,
    homeLabel,
    pendingApprovalCount,
    raMeetingCount,

    // Role flags
    isApprover,
    isOfficer,
    isGeneralAffairs,
    isAdministrator,

    // Menu visibility
    canViewProjectList,
    canViewApprovalQueue,
    canViewApprovalHistory,
    canViewApprovalRouteSettings,
    canViewRAMeeting,
    canViewCompletionReminder,
    canViewRAMaster,
    canViewSafetyReport,
    canViewKanbanTemplate,
    canViewInsurance,
    canViewPersonnelList,
    canViewBulkReport,
    canViewAdmin,
    canViewSafetyAnalytics,

    // Logout
    showLogoutDialog,
    isLogoutLoading,
    openLogoutDialog,
    closeLogoutDialog,
    doLogout,

    // Session timeout
    showSessionTimeoutModal,
    showSessionTimeout,
    closeSessionTimeoutModal
  }
}
