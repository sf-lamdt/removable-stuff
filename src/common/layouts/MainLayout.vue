<template>
  <v-app class="app-container" :class="`font-size-${fontSize}`">
    <!-- Fixed Top Header -->
    <div class="fixed-header" :style="{ height: `${headerHeight}px` }">
      <div class="header-container">
        <!-- Mobile: Hamburger menu button -->
        <div class="header-hamburger d-md-none">
          <v-btn icon size="small" variant="text" @click="toggleMobileDrawer">
            <v-icon>mdi-menu</v-icon>
          </v-btn>
        </div>
        <div class="header-logo-row">
          <v-icon icon="mdi-office-building" size="28" class="mr-2"></v-icon>
          <span class="header-title">工事管理システム</span>
        </div>
        <div v-if="user" class="header-user-row">
          <!-- Font Size Selector (v5.7) -->
          <div class="font-size-selector mr-4">
            <v-btn-toggle
              v-model="fontSize"
              mandatory
              density="compact"
              variant="outlined"
              size="small"
              @update:model-value="handleFontSizeChange"
            >
              <v-btn value="small" size="small" class="text-none">小</v-btn>
              <v-btn value="medium" size="small" class="text-none">中</v-btn>
              <v-btn value="large" size="small" class="text-none">大</v-btn>
            </v-btn-toggle>
          </div>
          <div class="user-info">
            <v-avatar size="28" color="blue-grey-lighten-3" class="mr-2">
              <v-icon icon="mdi-account" size="16" color="grey-darken-3"></v-icon>
            </v-avatar>
            <div class="user-info-text">
              <span class="user-name">{{ user.fullName }}</span>
              <span class="user-role">({{ userRoleText }})</span>
            </div>
          </div>
          <div class="user-actions">
            <!-- Logout Button -->
            <v-btn
              variant="text"
              size="small"
              color="white"
              class="logout-btn text-none"
              @click="logOut"
            >
              <v-icon start size="16">mdi-logout</v-icon>
              <span class="d-none d-sm-inline">ログアウト</span>
              <v-icon end size="16" class="d-sm-none">mdi-logout</v-icon>
            </v-btn>
          </div>
        </div>
      </div>
    </div>

    <v-navigation-drawer
      v-model="drawerModel"
      app
      :permanent="!isTemporaryDrawer"
      :temporary="isTemporaryDrawer"
      :rail="!isMenuExpandedFinal"
      color="blue-grey-darken-4"
      theme="dark"
      :width="isMenuExpandedFinal ? 260 : 100"
      class="main-drawer"
      @click:append="isTemporaryDrawer && (isMobileDrawerOpen = false)"
    >
      <!-- Toggle Button -->
      <div class="drawer-toggle">
        <v-btn icon size="small" @click="toggleMenu" variant="text" color="white">
          <v-icon>{{ isMenuExpanded ? 'mdi-chevron-left' : 'mdi-menu' }}</v-icon>
        </v-btn>
      </div>

      <v-list density="compact">
        <!-- ホーム - Label varies by role: GA shows "保険管理(ダッシュボード)" -->
        <v-list-item
          prepend-icon="mdi-home"
          :title="actualUserRole === 'AFFAIRS' ? '保険管理(ダッシュボード)' : 'ダッシュボード'"
          :to="homeRoute"
          :active="isDashboardRoute"
          color="blue-lighten-4"
        ></v-list-item>

        <!-- 工事一覧 -->
        <v-list-item
          v-if="canViewProjectList"
          prepend-icon="mdi-format-list-bulleted"
          title="工事一覧"
          :to="{ name: ROUTE_NAMES.SC_03_01 }"
        ></v-list-item>

        <!-- 承認待ち [n] -->
        <v-list-item
          v-if="canViewApprovalQueue"
          prepend-icon="mdi-check-circle"
          title="承認待ち"
          :to="{ name: ROUTE_NAMES.SC_04_01, query: { tab: '0' } }"
          :active="isApprovalQueueTab0 || isApprovalQueueTab1"
        >
          <template #append>
            <v-badge
              :content="pendingApprovalCount"
              :model-value="pendingApprovalCount > 0"
              color="error"
              inline
            >
            </v-badge>
          </template>
        </v-list-item>

        <!-- 承認履歴 -->
        <v-list-item
          v-if="canViewApprovalHistory"
          prepend-icon="mdi-history"
          title="承認履歴"
          :to="{ name: ROUTE_NAMES.SC_04_03 }"
          :active="isApprovalHistoryRoute"
        ></v-list-item>

        <!-- 承認ルート確認 (SO/Admin) - grouped with approval items for SO -->
        <v-list-item
          v-if="canViewApprovalRouteSettings"
          prepend-icon="mdi-check-circle"
          title="承認ルート確認"
          :to="{ name: ROUTE_NAMES.SC_04_04 }"
        ></v-list-item>

        <!-- RAミーティング [n] -->
        <v-list-item
          v-if="canViewRAMeeting"
          prepend-icon="mdi-shield-check"
          title="RAミーティング"
          :to="{ name: ROUTE_NAMES.SC_05_01 }"
        >
          <template #append>
            <v-badge
              :content="raMeetingCount"
              :model-value="raMeetingCount > 0"
              color="warning"
              inline
            >
            </v-badge>
          </template>
        </v-list-item>

        <!-- 完了督促 -->
        <v-list-item
          v-if="canViewCompletionReminder"
          prepend-icon="mdi-bell-alert"
          title="完了督促"
          :to="{ name: ROUTE_NAMES.SC_05_02 }"
        ></v-list-item>

        <!-- RAマスタ管理 -->
        <v-list-item
          v-if="canViewRAMaster"
          prepend-icon="mdi-database"
          title="RAマスタ管理"
          :to="{ name: ROUTE_NAMES.SC_05_03 }"
        ></v-list-item>

        <!-- 安全レポート -->
        <v-list-item
          v-if="canViewSafetyReport"
          prepend-icon="mdi-file-document"
          title="安全レポート"
          :to="{ name: ROUTE_NAMES.SC_05_04 }"
        ></v-list-item>

        <!-- 看板テンプレート (SO/Admin) - v7.1 -->
        <v-list-item
          v-if="canViewKanbanTemplate"
          prepend-icon="mdi-clipboard-text"
          title="看板テンプレート"
          :to="{ name: ROUTE_NAMES.SC_05_06 }"
        ></v-list-item>

        <!-- 日付別人員一覧 (GA/Admin) - v7.1 -->
        <v-list-item
          v-if="canViewPersonnelList"
          prepend-icon="mdi-calendar-account"
          title="日付別人員一覧"
          :to="{ name: ROUTE_NAMES.SC_05_05 }"
        ></v-list-item>

        <!-- 一括報告生成 (GA/Admin) - v7.1 -->
        <v-list-item
          v-if="canViewBulkReport"
          prepend-icon="mdi-file-multiple"
          title="一括報告生成"
          :to="{ name: ROUTE_NAMES.SC_06_02 }"
        ></v-list-item>

        <!-- 安全分析 (Phase 2 - deferred) -->
        <v-list-item
          v-if="canViewSafetyAnalytics"
          prepend-icon="mdi-chart-line"
          title="安全分析"
          :to="{ name: ROUTE_NAMES.UI_047 }"
        ></v-list-item>

        <!-- 管理 (Admin only) -->
        <v-list-item
          v-if="isAdministrator"
          prepend-icon="mdi-cog"
          title="管理"
          :to="{ name: ROUTE_NAMES.SC_07_01 }"
        ></v-list-item>

        <!-- マスタ同期 (Admin only) - v7.0 -->
        <v-list-item
          v-if="isAdministrator"
          prepend-icon="mdi-database-sync"
          title="マスタ同期"
          :to="{ name: ROUTE_NAMES.SC_07_03 }"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="bg-grey-lighten-4 main-content">
      <div class="bg-white px-5 py-3 border-b content-wrapper">
        <v-breadcrumbs :items="breadcrumbItems" density="compact" class="pa-0">
          <template v-slot:divider>
            <v-icon icon="mdi-chevron-right"></v-icon>
          </template>
        </v-breadcrumbs>
      </div>

      <div class="pa-5 pt-4 content-wrapper">
        <router-view />
      </div>
    </v-main>

    <!-- UI-011: Create New Project Modal -->
    <CreateProjectView />
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTE_NAMES } from '../const/routes'
import { STORAGE_KEYS } from '../const/constants'
// import { generateBreadcrumbs } from '../helpers/breadcrumb'
import type { User } from '@/common/entities/user.entities'
import { useUserStore } from '@/stores/user'
import { CreateProjectView } from '@/modules/project/create'
import { useAppDisplay } from '../composables/useDisplay'

// Responsive display
const { mobile, smAndDown, mdAndUp } = useAppDisplay()

// User store for selected role view (FR23 - session locked)
const userStore = useUserStore()

const drawer = ref(true)
const isMenuExpanded = ref(true)
const isMobileDrawerOpen = ref(false)
const router = useRouter()

// Responsive drawer: temporary on mobile, permanent on desktop
const isTemporaryDrawer = computed(() => mobile.value || smAndDown.value)

// Auto-collapse menu on mobile
const isMenuExpandedFinal = computed(() => {
  if (mobile.value) return false
  return isMenuExpanded.value
})

// Drawer model for mobile
const drawerModel = computed({
  get: () => (mobile.value ? isMobileDrawerOpen.value : drawer.value),
  set: (val) => {
    if (mobile.value) {
      isMobileDrawerOpen.value = val
    } else {
      drawer.value = val
    }
  }
})

// Header height responsive
const headerHeight = computed(() => (mobile.value ? 56 : 80))

// Font size selector state (v5.7)
const fontSize = ref<'small' | 'medium' | 'large'>('medium')

// Mock counts (in real app, fetch from API)
const pendingApprovalCount = ref(3)
const raMeetingCount = ref(5)

// Initialize font size on mount
onMounted(() => {
  initializeFontSize()
})

// Initialize font size from user settings (v5.7)
const initializeFontSize = () => {
  const savedFontSize = localStorage.getItem('user_font_size')
  if (savedFontSize && ['small', 'medium', 'large'].includes(savedFontSize)) {
    fontSize.value = savedFontSize as 'small' | 'medium' | 'large'
  }
}

// Handle font size change (v5.7)
const handleFontSizeChange = (newSize: 'small' | 'medium' | 'large') => {
  fontSize.value = newSize
  localStorage.setItem('user_font_size', newSize)
}

// Get user data from localStorage
const user = computed<User | null>(() => {
  const userData = localStorage.getItem(STORAGE_KEYS.USER)
  if (userData) {
    try {
      return JSON.parse(userData)
    } catch (e) {
      return null
    }
  }
  return null
})

// Get current user's actual role
const actualUserRole = computed(() => {
  if (!user.value?.roles) return null
  return user.value.roles[0]
})

// Get user role text based on actual role
const userRoleText = computed(() => {
  if (!actualUserRole.value) return ''
  switch (actualUserRole.value) {
    case 'INPUT_USER':
      return '工事担当者'
    case 'CONSTRUCTION_MANAGER':
      return '工事責任者'
    case 'APPROVER':
      return '承認者'
    case 'OFFICER':
      return '工事安全'
    case 'AFFAIRS':
      return '総務'
    case 'ADMINISTRATOR':
      return '管理者'
    default:
      return ''
  }
})

// Get home route based on actual user role
const homeRoute = computed(() => {
  const role = actualUserRole.value
  switch (role) {
    case 'OFFICER':
      return { name: ROUTE_NAMES.SC_02_02 } // Safety Dashboard
    case 'AFFAIRS':
      return { name: ROUTE_NAMES.SC_02_03 } // GA Dashboard
    case 'ADMINISTRATOR':
      return { name: ROUTE_NAMES.DASHBOARD } // Dashboard (RoleDashboard.vue with AdminDashboardView)
    default:
      return { name: ROUTE_NAMES.DASHBOARD } // Project Dashboard
  }
})

// Menu visibility based on actual user role
const canViewProjectList = computed(() => {
  // All roles can view 工事一覧
  return !!actualUserRole.value
})

const canViewApprovalQueue = computed(() => {
  const role = actualUserRole.value
  return role === 'APPROVER' || role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewApprovalHistory = computed(() => {
  const role = actualUserRole.value
  return role === 'APPROVER' || role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewRAMeeting = computed(() => {
  const role = actualUserRole.value
  return role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewCompletionReminder = computed(() => {
  const role = actualUserRole.value
  return role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewRAMaster = computed(() => {
  const role = actualUserRole.value
  return role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewSafetyReport = computed(() => {
  const role = actualUserRole.value
  return role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewKanbanTemplate = computed(() => {
  const role = actualUserRole.value
  return role === 'OFFICER' || role === 'ADMINISTRATOR'
})

const canViewSystemSettings = computed(() => {
  const role = actualUserRole.value
  return role === 'ADMINISTRATOR'
})

const canViewApprovalRouteSettings = computed(() => {
  const role = actualUserRole.value
  return role === 'OFFICER' || role === 'ADMINISTRATOR'
})

// v6.3: Safety analytics menu deferred (Phase 2)
const canViewSafetyAnalytics = computed(() => {
  return false
})

// Check user roles based on actual role
const isApprover = computed(() => {
  return actualUserRole.value === 'APPROVER'
})

const isContructionManager = computed(() => {
  return actualUserRole.value === 'CONSTRUCTION_MANAGER'
})

const isSafetyOfficer = computed(() => {
  return actualUserRole.value === 'OFFICER'
})

const isGeneralAffairs = computed(() => {
  return actualUserRole.value === 'AFFAIRS'
})

const isAdministrator = computed(() => {
  return actualUserRole.value === 'ADMINISTRATOR'
})

// Check if user can view labor insurance management (GA only)
const canViewLaborInsuranceManagement = computed(() => {
  return isGeneralAffairs.value
})

const canViewLaborInsuranceSearch = computed(() => {
  return isGeneralAffairs.value
})

// GA/Admin: 日付別人員一覧 (UI-054)
const canViewPersonnelList = computed(() => {
  return isGeneralAffairs.value || isAdministrator.value
})

// GA/Admin: 一括報告生成 (UI-053)
const canViewBulkReport = computed(() => {
  return isGeneralAffairs.value || isAdministrator.value
})

const route = useRoute()
const breadcrumbItems = computed(() => {
  // return generateBreadcrumbs(route.path, router) as any[]
  return []
})

// Check if current route is a dashboard page (should highlight "ホーム" menu)
const isDashboardRoute = computed(() => {
  return (
    route.name === ROUTE_NAMES.DASHBOARD ||
    route.name === ROUTE_NAMES.SC_02_02 || // Safety Dashboard
    route.name === ROUTE_NAMES.SC_02_03 // Labor Insurance Dashboard
  )
})

// Check if approval queue route matches specific tab
const isApprovalQueueTab0 = computed(() => {
  return (
    route.name === ROUTE_NAMES.SC_04_01 &&
    (route.query.tab === '0' || route.query.tab === undefined)
  )
})

const isApprovalQueueTab1 = computed(() => {
  return route.name === ROUTE_NAMES.SC_04_01 && route.query.tab === '1'
})

// Check if current route is approval history
const isApprovalHistoryRoute = computed(() => {
  return route.name === ROUTE_NAMES.SC_04_03
})

// Check if current route is SC-07-01 (Admin Management)
const isAdminManagementRoute = computed(() => {
  return (
    route.name === ROUTE_NAMES.SC_07_01 ||
    route.name === ROUTE_NAMES.UI_056 || // Legacy: User Management
    route.name === ROUTE_NAMES.UI_062 // Legacy: System Settings
  )
})

// Toggle menu
const toggleMenu = () => {
  isMenuExpanded.value = !isMenuExpanded.value
}

// Toggle mobile drawer
const toggleMobileDrawer = () => {
  isMobileDrawerOpen.value = !isMobileDrawerOpen.value
}

const logOut = () => {
  userStore.clearUserData()
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
  router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
}

// Note: handleNewProject and handleKanbanExport removed - handled in respective screens
</script>

<style scoped lang="scss">
@use '@/assets/common/main-layout.scss';
</style>
