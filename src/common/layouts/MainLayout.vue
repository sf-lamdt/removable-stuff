<template>
  <v-app class="app-container" :class="`font-size-${fontSize}`">
    <!-- Fixed Top Header -->
    <div class="fixed-header">
      <div class="header-container">
        <div class="header-logo-row">
          <v-icon icon="mdi-office-building" size="28" class="mr-2"></v-icon>
          <span class="header-title">工事管理システム</span>
        </div>
        <!-- Perspective Switcher (FR23) - SO/Admin only -->
        <div v-if="showPerspectiveSwitcher" class="header-center">
          <v-select
            v-model="selectedPerspective"
            :items="perspectiveOptions"
            item-title="label"
            item-value="value"
            density="compact"
            variant="outlined"
            hide-details
            style="width: 200px"
            class="perspective-select"
            @update:model-value="handlePerspectiveChange"
          >
            <template #label>
              <span class="text-body-2">視点切替: {{ currentPerspectiveLabel }}</span>
            </template>
          </v-select>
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
            <v-icon icon="mdi-account-circle" size="18" class="mr-1"></v-icon>
            <span class="user-text">{{ user.fullName }} ({{ userRoleText }})</span>
          </div>
          <div class="user-actions">
            <a href="#" class="action-link" @click.prevent="logOut">ログアウト</a>
          </div>
        </div>
      </div>
    </div>

    <!-- Training Mode Banner (when not in own role) -->
    <v-alert
      v-if="isTrainingMode"
      type="warning"
      variant="tonal"
      density="compact"
      class="training-banner"
      prominent
      closable
      @click:close="resetToOwnRole"
    >
      <template #prepend>
        <v-icon>mdi-school</v-icon>
      </template>
      <div class="d-flex align-center justify-space-between">
        <span>
          <strong>研修モード:</strong> {{ currentPerspectiveLabel }}として操作中
          <span class="text-caption ml-2"> (実際のユーザー: {{ actualUserRoleText }}) </span>
        </span>
        <v-btn size="small" variant="text" class="text-none ml-2" @click="resetToOwnRole">
          自分のロールに戻す
        </v-btn>
      </div>
    </v-alert>

    <v-navigation-drawer
      v-model="drawer"
      app
      permanent
      :rail="!isMenuExpanded"
      color="blue-grey-darken-4"
      theme="dark"
      :width="isMenuExpanded ? 260 : 100"
      class="main-drawer"
    >
      <!-- Toggle Button -->
      <div class="drawer-toggle">
        <v-btn icon size="small" @click="toggleMenu" variant="text" color="white">
          <v-icon>{{ isMenuExpanded ? 'mdi-chevron-left' : 'mdi-menu' }}</v-icon>
        </v-btn>
      </div>

      <v-list density="compact">
        <!-- ホーム -->
        <v-list-item
          prepend-icon="mdi-home"
          title="ダッシュボード"
          :to="homeRoute"
          :active="isDashboardRoute"
          color="blue-lighten-4"
        ></v-list-item>

        <!-- 工事一覧 -->
        <v-list-item
          v-if="canViewProjectList"
          prepend-icon="mdi-format-list-bulleted"
          title="工事一覧"
          :to="{ name: ROUTE_NAMES.UI_010 }"
        ></v-list-item>

        <!-- 承認待ち [n] -->
        <v-list-item
          v-if="canViewApprovalQueue"
          prepend-icon="mdi-check-circle"
          title="承認待ち"
          :to="{ name: ROUTE_NAMES.UI_030, query: { tab: '0' } }"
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
          :to="{ name: ROUTE_NAMES.UI_033_RA }"
          :active="isApprovalHistoryRoute"
        ></v-list-item>

        <!-- 承認ルート確認 (SO/Admin) - grouped with approval items for SO -->
        <v-list-item
          v-if="canViewApprovalRouteSettings"
          prepend-icon="mdi-check-circle"
          title="承認ルート確認"
          :to="{ name: ROUTE_NAMES.UI_033 }"
        ></v-list-item>

        <!-- RAミーティング [n] -->
        <v-list-item
          v-if="canViewRAMeeting"
          prepend-icon="mdi-shield-check"
          title="RAミーティング"
          :to="{ name: ROUTE_NAMES.UI_041 }"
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
          :to="{ name: ROUTE_NAMES.UI_042 }"
        ></v-list-item>

        <!-- RAマスタ管理 -->
        <v-list-item
          v-if="canViewRAMaster"
          prepend-icon="mdi-database"
          title="RAマスタ管理"
          :to="{ name: ROUTE_NAMES.UI_043 }"
        ></v-list-item>

        <!-- 安全レポート -->
        <v-list-item
          v-if="canViewSafetyReport"
          prepend-icon="mdi-file-document"
          title="安全レポート"
          :to="{ name: ROUTE_NAMES.UI_044 }"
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
          prepend-icon="mdi-magnify-plus-outline"
          title="日付別人員一覧"
          :to="{ name: ROUTE_NAMES.UI_054 }"
          v-if="canViewLaborInsuranceSearch"
        ></v-list-item>
        <!-- <v-list-item
          v-if="canViewSystemSettings"
          prepend-icon="mdi-cog"
          title="管理者ダッシュボード"
          :to="{ name: ROUTE_NAMES.UI_060 }"
        ></v-list-item> -->
        <v-list-item
          v-if="canViewLaborInsuranceSearch"
          title="一括報告生成"
          prepend-icon="mdi-file-document-multiple-outline"
          :to="{ name: ROUTE_NAMES.UI_053 }"
        ></v-list-item>
        <!-- <v-list-item
          prepend-icon="mdi-account-group"
          title="ユーザー管理"
          :to="{ name: ROUTE_NAMES.UI_056 }"
          v-if="canViewUserManagement"
        ></v-list-item> -->

        <v-list-item
          prepend-icon="mdi-clipboard-text"
          title="看板テンプレート"
          :to="{ name: ROUTE_NAMES.UI_080 }"
          v-if="canViewKanbanTemplate"
        ></v-list-item>
        <!-- <v-list-item
          prepend-icon="mdi-magnify-plus"
          title="詳細検索"
          :to="{ name: ROUTE_NAMES.UI_010 }"
        ></v-list-item> -->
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
import { CreateProjectView } from '@/modules/project/create'

const drawer = ref(true)
const isMenuExpanded = ref(true)
const router = useRouter()

// Perspective switcher state (FR23)
const selectedPerspective = ref<string>('')
const perspectiveOptions = ref<Array<{ label: string; value: string }>>([])

// Font size selector state (v5.7)
const fontSize = ref<'small' | 'medium' | 'large'>('medium')

// Mock counts (in real app, fetch from API)
const pendingApprovalCount = ref(3)
const raMeetingCount = ref(5)

// Initialize perspective options and font size on mount
onMounted(() => {
  initializePerspectiveOptions()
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

// Get current perspective (selected or actual role)
const currentPerspective = computed(() => {
  return selectedPerspective.value || actualUserRole.value
})

// Get user role text (based on current perspective)
const userRoleText = computed(() => {
  const role = currentPerspective.value
  if (!role) return ''
  switch (role) {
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

// Get current perspective label
const currentPerspectiveLabel = computed(() => {
  return userRoleText.value || '現在の視点'
})

// Get actual user role text (for display in training mode)
const actualUserRoleText = computed(() => {
  const role = actualUserRole.value
  if (!role) return ''
  switch (role) {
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

// Reset to own role
const resetToOwnRole = () => {
  if (actualUserRole.value) {
    selectedPerspective.value = actualUserRole.value
    localStorage.setItem('dashboard_perspective', actualUserRole.value)
    router.push({ name: getDashboardRouteForPerspective(actualUserRole.value) })
  }
}

// Check if in training mode (not in own role)
const isTrainingMode = computed(() => {
  // Only show training mode if:
  // 1. User has selected a perspective (not empty)
  // 2. Selected perspective is different from actual user role
  // 3. User is actually using perspective switcher (SO or Admin)
  if (!showPerspectiveSwitcher.value) return false
  if (!selectedPerspective.value) return false
  return selectedPerspective.value !== actualUserRole.value
})

// Show perspective switcher (SO/Admin only, based on actual role)
const showPerspectiveSwitcher = computed(() => {
  return actualUserRole.value === 'OFFICER' || actualUserRole.value === 'ADMINISTRATOR'
})

// Initialize perspective options
const initializePerspectiveOptions = () => {
  if (!showPerspectiveSwitcher.value) return

  const options = [
    { label: '工事担当者 (PIC)', value: 'INPUT_USER' },
    { label: '工事責任者 (CM)', value: 'CONSTRUCTION_MANAGER' },
    { label: '承認者 (Approver)', value: 'APPROVER' },
    { label: '工事安全 (SO)', value: 'OFFICER' }
  ]

  if (isAdministrator.value) {
    options.push(
      { label: '総務 (GA)', value: 'AFFAIRS' },
      { label: '管理者 (Admin)', value: 'ADMINISTRATOR' }
    )
  }

  perspectiveOptions.value = options
  // Initialize with actual user role (not training mode by default)
  selectedPerspective.value = actualUserRole.value || ''

  // Load saved perspective from localStorage if exists
  const savedPerspective = localStorage.getItem('dashboard_perspective')
  if (savedPerspective && options.some((opt) => opt.value === savedPerspective)) {
    selectedPerspective.value = savedPerspective
  }
}

// Handle perspective change
const handlePerspectiveChange = (newPerspective: string) => {
  selectedPerspective.value = newPerspective
  // Save perspective to localStorage
  localStorage.setItem('dashboard_perspective', newPerspective)
  // In real app, update menu visibility and dashboard based on perspective
  // Navigate to appropriate dashboard
  router.push({ name: getDashboardRouteForPerspective(newPerspective) })
}

// Get dashboard route for perspective
const getDashboardRouteForPerspective = (perspective: string): string => {
  switch (perspective) {
    case 'OFFICER':
      return ROUTE_NAMES.UI_040 // Safety Dashboard
    case 'AFFAIRS':
      return ROUTE_NAMES.UI_050 // GA Dashboard
    default:
      return ROUTE_NAMES.DASHBOARD // Project Dashboard
  }
}

// Get home route based on current perspective
const homeRoute = computed(() => {
  const perspective = currentPerspective.value
  return { name: getDashboardRouteForPerspective(perspective || '') }
})

// Menu visibility based on current perspective
const canViewProjectList = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: All roles can view 工事一覧
  return !!perspective
})

const canViewApprovalQueue = computed(() => {
  const perspective = currentPerspective.value
  return (
    perspective === 'APPROVER' || // Approver queue
    perspective === 'OFFICER' || // SO delete approvals (Stage 2)
    perspective === 'ADMINISTRATOR'
  )
})

const canViewApprovalHistory = computed(() => {
  const perspective = currentPerspective.value
  return perspective === 'APPROVER' || perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

const canViewRAMeeting = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: SO only (Admin can access via role switch/direct URL)
  return perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

const canViewCompletionReminder = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: SO only
  return perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

const canViewRAMaster = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: SO only
  return perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

const canViewSafetyReport = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: SO only
  return perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

const canViewKanbanTemplate = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: SO and Admin
  return perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

const canViewSystemSettings = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: Admin only (per Admin column)
  return perspective === 'OFFICER'
})

const canViewApprovalRouteSettings = computed(() => {
  const perspective = currentPerspective.value
  // v6.4: SO and Admin can view approval routes
  return perspective === 'OFFICER' || perspective === 'ADMINISTRATOR'
})

// v6.3: Safety analytics menu deferred (Phase 2)
const canViewSafetyAnalytics = computed(() => {
  return false
})

// Check user roles (based on current perspective)
const isApprover = computed(() => {
  return currentPerspective.value === 'APPROVER'
})

const isContructionManager = computed(() => {
  return currentPerspective.value === 'CONSTRUCTION_MANAGER'
})

const isSafetyOfficer = computed(() => {
  return currentPerspective.value === 'OFFICER'
})

const isGeneralAffairs = computed(() => {
  return currentPerspective.value === 'AFFAIRS'
})

const isAdministrator = computed(() => {
  return currentPerspective.value === 'ADMINISTRATOR'
})

// Check if user can view labor insurance management (GA only)
const canViewLaborInsuranceManagement = computed(() => {
  return isGeneralAffairs.value
})

const canViewLaborInsuranceSearch = computed(() => {
  return isGeneralAffairs.value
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
    route.name === ROUTE_NAMES.UI_040 || // Safety Dashboard
    route.name === ROUTE_NAMES.UI_050 // Labor Insurance Dashboard
  )
})

// Check if approval queue route matches specific tab
const isApprovalQueueTab0 = computed(() => {
  return (
    route.name === ROUTE_NAMES.UI_030 && (route.query.tab === '0' || route.query.tab === undefined)
  )
})

const isApprovalQueueTab1 = computed(() => {
  return route.name === ROUTE_NAMES.UI_030 && route.query.tab === '1'
})

// Check if current route is approval history
const isApprovalHistoryRoute = computed(() => {
  return route.name === ROUTE_NAMES.UI_033_RA
})

// Check if current route is UI_060 (Admin Management)
const isAdminManagementRoute = computed(() => {
  return (
    route.name === ROUTE_NAMES.UI_060 ||
    route.name === ROUTE_NAMES.UI_056 ||
    route.name === ROUTE_NAMES.UI_062
  )
})

// Toggle menu
const toggleMenu = () => {
  isMenuExpanded.value = !isMenuExpanded.value
}

const logOut = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN)
  localStorage.removeItem(STORAGE_KEYS.USER)
  router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
}

// Note: handleNewProject and handleKanbanExport removed - handled in respective screens
</script>

<style scoped lang="scss">
@use '@/assets/common/main-layout.scss';
</style>
