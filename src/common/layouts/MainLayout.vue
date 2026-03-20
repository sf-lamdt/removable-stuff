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

        <!-- Logo — ACT-06/ACT-01: Click → ホーム (role dashboard) -->
        <div class="header-logo-row" style="cursor: pointer" @click="handleLogoClick">
          <v-icon icon="mdi-office-building" size="28" class="mr-2"></v-icon>
          <span class="header-title">工事管理システム</span>
        </div>

        <div v-if="user" class="header-user-row">
          <!-- Font Size Selector — ACT-04 -->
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
            <!-- Logout Button — ACT-05 -->
            <v-btn
              variant="text"
              size="small"
              color="white"
              class="logout-btn text-none"
              :loading="isLogoutLoading"
              @click="openLogoutDialog"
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
        <!-- ホーム — ACT-06: Label varies by role; GA shows "保険管理(ダッシュボード)" -->
        <v-list-item
          prepend-icon="mdi-home"
          :title="homeLabel"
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

        <!-- 承認ルート確認 (SO/Admin) -->
        <v-list-item
          v-if="canViewApprovalRouteSettings"
          prepend-icon="mdi-check-circle-outline"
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

        <!-- 看板テンプレート (SO/Admin) -->
        <v-list-item
          v-if="canViewKanbanTemplate"
          prepend-icon="mdi-clipboard-text"
          title="看板テンプレート"
          :to="{ name: ROUTE_NAMES.SC_05_06 }"
        ></v-list-item>

        <!-- 日付別人員一覧 (GA/Admin) -->
        <v-list-item
          v-if="canViewPersonnelList"
          prepend-icon="mdi-calendar-account"
          title="日付別人員一覧"
          :to="{ name: ROUTE_NAMES.SC_05_05 }"
        ></v-list-item>

        <!-- 一括報告生成 (GA/Admin) -->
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
          v-if="canViewAdmin"
          prepend-icon="mdi-cog"
          title="管理"
          :to="{ name: ROUTE_NAMES.SC_07_01 }"
        ></v-list-item>

        <!-- マスタ同期 (Admin only) -->
        <v-list-item
          v-if="canViewAdmin"
          prepend-icon="mdi-database-sync"
          title="マスタ同期"
          :to="{ name: ROUTE_NAMES.SC_07_03 }"
        ></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="bg-grey-lighten-4 main-content">
      <!-- ACT-07: Breadcrumb -->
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

    <!-- ACT-05: Logout Confirmation Dialog (P-08-02) -->
    <ConfirmationDialog
      v-model="showLogoutDialog"
      action-name="ログアウト"
      message="ログアウトしますか？"
      ok-text="ログアウト"
      cancel-text="キャンセル"
      ok-color="primary"
      @confirm="doLogout"
      @cancel="closeLogoutDialog"
    />

    <!-- ACT-02: Session Timeout Modal -->
    <v-dialog v-model="showSessionTimeoutModal" max-width="450" persistent>
      <v-card>
        <v-card-title class="text-h6 pa-4 d-flex align-center">
          <v-icon color="warning" class="mr-2">mdi-clock-alert</v-icon>
          セッション切れ
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-6">
          セッションが期限切れです。再度ログインしてください。
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn
            color="primary"
            variant="elevated"
            size="large"
            class="text-none"
            @click="handleSessionTimeoutLogin"
          >
            ログイン
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ACT-01 ACT-04: 500 Error Page -->
    <v-dialog v-model="showErrorPage" max-width="500" persistent>
      <v-card>
        <v-card-title class="text-h6 pa-4 d-flex align-center">
          <v-icon color="error" class="mr-2">mdi-alert-circle</v-icon>
          システムエラー
        </v-card-title>
        <v-divider />
        <v-card-text class="pa-6">
          システムエラーが発生しました。
        </v-card-text>
        <v-divider />
        <v-card-actions class="pa-4">
          <v-spacer />
          <v-btn
            color="primary"
            variant="elevated"
            size="large"
            class="text-none"
            @click="handleRetry"
          >
            再試行
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ROUTE_NAMES } from '../const/routes'
import { useAppDisplay } from '../composables/useDisplay'
import { buildBreadcrumbItems } from '../helpers/breadcrumb'
import { useSessionTimeout } from '../composables/useSessionTimeout'
import { useAppShellController } from '../modules/app-shell/controller/useAppShellController'
import { CreateProjectView } from '@/modules/project/create'
import ConfirmationDialog from '../components/ConfirmationDialog.vue'

// ==================== Controller ====================
const controller = useAppShellController()
const router = useRouter()
const route = useRoute()

// Destructure controller state
const {
  user,
  userRoleText,
  fontSize,
  isLoading: _isAppLoading,
  errorMessage,
  homeRoute,
  homeLabel,
  pendingApprovalCount,
  raMeetingCount,
  isAdministrator: _isAdministrator,
  canViewProjectList,
  canViewApprovalQueue,
  canViewApprovalHistory,
  canViewApprovalRouteSettings,
  canViewRAMeeting,
  canViewCompletionReminder,
  canViewRAMaster,
  canViewSafetyReport,
  canViewKanbanTemplate,
  canViewPersonnelList,
  canViewBulkReport,
  canViewAdmin,
  canViewSafetyAnalytics,
  showLogoutDialog,
  isLogoutLoading,
  showSessionTimeoutModal,
  initializeUser,
  initializeFontSize,
  handleFontSizeChange,
  toggleMenu,
  toggleMobileDrawer,
  openLogoutDialog,
  closeLogoutDialog,
  doLogout,
  closeSessionTimeoutModal,
  isMenuExpanded
} = controller

// ==================== Responsive ====================
const { mobile, smAndDown } = useAppDisplay()

const drawer = ref(true)
const isMobileDrawerOpen = ref(false)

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

// Header height responsive — ACT-01
const headerHeight = computed(() => (mobile.value ? 56 : 80))

// ==================== Breadcrumb — ACT-07 ====================
// buildBreadcrumbItems returns {title, disabled, to?}[] matching Vuetify v-breadcrumbs items shape
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const breadcrumbItems = computed(() => buildBreadcrumbItems(route) as any)

// ==================== Active Route Detection ====================
const isDashboardRoute = computed(() => {
  return (
    route.name === ROUTE_NAMES.DASHBOARD ||
    route.name === ROUTE_NAMES.SC_02_02 ||
    route.name === ROUTE_NAMES.SC_02_03
  )
})

const isApprovalQueueTab0 = computed(() => {
  return (
    route.name === ROUTE_NAMES.SC_04_01 &&
    (route.query.tab === '0' || route.query.tab === undefined)
  )
})

const isApprovalQueueTab1 = computed(() => {
  return route.name === ROUTE_NAMES.SC_04_01 && route.query.tab === '1'
})

const isApprovalHistoryRoute = computed(() => {
  return route.name === ROUTE_NAMES.SC_04_03
})

// ==================== Error State ====================
const showErrorPage = ref(false)

const handleRetry = () => {
  showErrorPage.value = false
  initializeUser()
}

// Watch for error from user fetch
watch(errorMessage, (err) => {
  if (err) showErrorPage.value = true
})

// ==================== Session Timeout — ACT-02 ====================
// Proactive token refresh every 25 min; shows timeout modal on 401 ERR_SESSION_EXPIRED
const { start: startSessionTimeout, stop: stopSessionTimeout } = useSessionTimeout({
  onTimeout: () => showSessionTimeoutModal.value = true,
  onReplayAttack: () => doLogout()
})

// ==================== Logo Click — ACT-06 ====================
const handleLogoClick = () => {
  router.push(homeRoute.value)
}

// ==================== Session Timeout Login — ACT-02 ====================
const handleSessionTimeoutLogin = () => {
  closeSessionTimeoutModal()
  router.push({ name: ROUTE_NAMES.AUTH_LOGIN })
}

// ==================== Initialize — ACT-01 ====================
onMounted(() => {
  initializeFontSize()
  initializeUser()
  startSessionTimeout()
})

// Stop session timeout tracking on unmount
onBeforeUnmount(() => {
  stopSessionTimeout()
})
</script>

<style scoped lang="scss">
@use '@/assets/common/main-layout.scss';
</style>
