<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import type {
  AffairsProjectItem,
  ApproverProjectItem,
  CMProjectItem,
  ProjectItem,
  SafetyProjectItem,
  SystemActivitiesItem
} from '../entities/entities'
import { useDashboardController } from '../controller/controller'
import RoleDashboard from './components/RoleDashboard.vue'
import DeleteConfirmDialog from './components/DeleteConfirmDialog.vue'
import { CreateProjectView } from '@/modules/project/create'
import SafetyDashboardView from '@/modules/safety/dashboard/view/SafetyDashboardView.vue'
import LaborInsuranceDashboardView from '@/modules/affairs/laborinsurance/dashboard/view/LaborInsuranceDashboardView.vue'
import type {
  DashboardActionKey,
  DashboardRoleKey,
  DashboardTableType
} from '../consts/dashboard.constants'
import router from '@/router'
import { ROUTE_NAMES } from '@/common/const/routes'

const dashboardController = useDashboardController()

const {
  user,
  isInputUser,
  isConstructionManager,
  isApprover,
  inputUserProjects,
  cmProjects,
  approverProjects,
  safetyProjects,
  affairsProjects,
  systemActivities,
  currentPerspectiveRole
} = storeToRefs(dashboardController)

const {
  load,
  goToNewProject,
  goToSearchProject,
  goToProjectDetail,
  goToRACreation,
  goToCMEdit,
  goToCMDetail,
  goToPendingApprovalsList,
  goToApprovalHistory,
  goToApproveReject,
  goToRAMeetingManagement,
  goToSendReminder,
  goToSafetyReport,
  goToSafetySearchProject,
  goToSafetyDetail,
  goToSafetyReminder,
  goToInsuranceList,
  goToInsuranceApplication,
  goToLaborInsuranceReport,
  goToAffairsApplication,
  goToAffairsDetail,
  goToUserManagement,
  goToSystemSettings,
  goToApprovalRouteSettings,
  goToSystemReport,
  goToAuditLogDetail,
  goToSignboardTemplate
} = dashboardController

// Delete confirmation dialog state
const showDeleteConfirmDialog = ref(false)
const projectToDelete = ref<ProjectItem | CMProjectItem | SafetyProjectItem | null>(null)

// Handle edit project action
const handleEditProject = (item: ProjectItem | CMProjectItem | SafetyProjectItem) => {
  const projectCode = 'code' in item ? item.code : ''
  router.push({
    name: ROUTE_NAMES.UI_019,
    params: { projectCode }
  })
}

// Handle delete project action (for DRAFT/AWAITING)
const handleDeleteProject = (item: ProjectItem | CMProjectItem | SafetyProjectItem) => {
  projectToDelete.value = item
  showDeleteConfirmDialog.value = true
}

// Handle delete request action (for APPROVED)
const handleDeleteRequest = (item: ProjectItem | CMProjectItem | SafetyProjectItem) => {
  const projectCode = 'code' in item ? item.code : ''
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode },
    query: { action: 'deleteRequest' }
  })
}

// Handle edit insurance status action (for GENERAL_AFFAIRS)
const handleEditInsuranceStatus = (item: AffairsProjectItem) => {
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode: item.code }
  })
}

// Handle submit project action (for AWAITING_SUBMISSION)
const handleSubmitProject = (item: ProjectItem | CMProjectItem | SafetyProjectItem) => {
  const projectCode = 'code' in item ? item.code : ''
  // Navigate to submit confirmation or directly submit
  router.push({
    name: ROUTE_NAMES.UI_017,
    params: { projectCode }
  })
}

// Handle complete project action (for APPROVED)
const handleCompleteProject = (item: ProjectItem | CMProjectItem | SafetyProjectItem) => {
  const projectCode = 'code' in item ? item.code : ''
  // Navigate to detail view with complete action
  router.push({
    name: ROUTE_NAMES.UI_016,
    params: { projectCode },
    query: { action: 'complete' }
  })
}

// Confirm delete action
const confirmDelete = () => {
  if (projectToDelete.value) {
    console.log('Deleting project:', projectToDelete.value)
    // TODO: Call API to soft delete project
    // Then refresh the dashboard data
    void load()
  }
  projectToDelete.value = null
}

// Action handler map - maps action keys to their corresponding handler functions
const actionHandlers: Record<DashboardActionKey, (item?: any) => void> = {
  NEW_PROJECT: goToNewProject,
  SEARCH_PROJECT: goToSearchProject,
  EDIT_PROJECT: handleEditProject,
  DELETE_PROJECT: handleDeleteProject,
  DELETE_REQUEST: handleDeleteRequest,
  SUBMIT_PROJECT: handleSubmitProject,
  COMPLETE_PROJECT: handleCompleteProject,
  EDIT_INSURANCE_STATUS: (item: AffairsProjectItem) => handleEditInsuranceStatus(item),
  CREATE_RA: goToRACreation,
  PENDING_APPROVALS_LIST: goToPendingApprovalsList,
  APPROVAL_HISTORY: goToApprovalHistory,
  RA_MEETING_MANAGEMENT: goToRAMeetingManagement,
  SEND_REMINDER: goToSendReminder,
  SAFETY_REPORT: goToSafetyReport,
  SAFETY_SEARCH_PROJECT: goToSafetySearchProject,
  RA_MASTER_DATA: () => router.push({ name: ROUTE_NAMES.UI_043 }),
  ORG_HIERARCHY_VIEW: () => router.push({ name: ROUTE_NAMES.UI_033 }),
  INSURANCE_LIST: goToInsuranceList,
  INSURANCE_APPLICATION: goToInsuranceApplication,
  LABOR_INSURANCE_REPORT: goToLaborInsuranceReport,
  USER_MANAGEMENT: goToUserManagement,
  SYSTEM_SETTINGS: goToSystemSettings,
  APPROVAL_ROUTE_SETTINGS: goToApprovalRouteSettings,
  SYSTEM_REPORT: goToSystemReport,
  AUDIT_LOG_DETAIL: goToAuditLogDetail,
  SIGNBOARD_TEMPLATE: goToSignboardTemplate,
  REFRESH_DASHBOARD: () => {
    void load()
  },
  APPLY_FILTER: () => {
    // Filter is applied in RoleDashboard component
    console.log('Filter applied')
  }
}

// Check if user should see RoleDashboard (for INPUT_USER, CONSTRUCTION_MANAGER, APPROVER, ADMINISTRATOR)
const shouldShowRoleDashboard = computed(() => {
  // FR23: Show RoleDashboard for actual user roles OR selected role view
  // This ensures SO/Admin can see RoleDashboard when they select those views
  const role = currentPerspectiveRole.value
  return (
    role === 'INPUT_USER' ||
    role === 'CONSTRUCTION_MANAGER' ||
    role === 'APPROVER' ||
    role === 'ADMINISTRATOR'
  )
})

// FR23: Use currentPerspectiveRole from controller (based on selectedRoleView)
const currentRole = computed<DashboardRoleKey | null>(() => {
  return currentPerspectiveRole.value as DashboardRoleKey | null
})

const handleAction = (actionKey: DashboardActionKey, item?: any) => {
  const handler = actionHandlers[actionKey]
  if (handler) {
    handler(item)
  }
}

const handleRowClick = (payload: {
  type: DashboardTableType
  item:
    | ProjectItem
    | CMProjectItem
    | ApproverProjectItem
    | SafetyProjectItem
    | AffairsProjectItem
    | SystemActivitiesItem
}) => {
  if (payload.type === 'INPUT_USER') {
    goToProjectDetail(payload.item as ProjectItem)
    return
  }

  if (payload.type === 'CM') {
    const cmItem = payload.item as CMProjectItem
    // Always go to detail view when clicking row
    // Edit button will handle edit navigation
    goToCMDetail(cmItem)
    return
  }

  if (payload.type === 'APPROVER') {
    goToApproveReject(payload.item as ApproverProjectItem)
    return
  }

  if (payload.type === 'SAFETY_OFFICER') {
    const safetyItem = payload.item as SafetyProjectItem
    // Always go to detail view when clicking row
    // Reminder button (督促) will handle reminder navigation
    goToSafetyDetail(safetyItem)
    return
  }

  if (payload.type === 'GENERAL_AFFAIRS') {
    const affairsItem = payload.item as AffairsProjectItem
    // Always go to detail view when clicking row
    // Action buttons will handle specific actions
    goToAffairsDetail(affairsItem)
    return
  }

  if (payload.type === 'ADMINISTRATOR') {
    goToAuditLogDetail()
  }
}

onMounted(() => {
  void load()
})
</script>

<template>
  <!-- RoleDashboard: Only for INPUT_USER, CONSTRUCTION_MANAGER, APPROVER -->
  <RoleDashboard
    v-if="shouldShowRoleDashboard && currentRole"
    :role="currentRole"
    :user-name="user ? user.fullName : null"
    :input-user-projects="inputUserProjects"
    :cm-projects="cmProjects"
    :approver-projects="approverProjects"
    :safety-projects="safetyProjects"
    :affairs-projects="affairsProjects"
    :system-activities="systemActivities"
    @action="handleAction"
    @row-click="handleRowClick"
  />

  <!-- SafetyDashboardView: For SAFETY_OFFICER (based on current perspective role) -->
  <SafetyDashboardView v-if="currentPerspectiveRole === 'OFFICER'" />

  <!-- LaborInsuranceDashboardView: For GENERAL_AFFAIRS (based on current perspective role) -->
  <LaborInsuranceDashboardView v-if="currentPerspectiveRole === 'GENERAL_AFFAIRS'" />

  <!-- REMOVED: UI-011 merged into SC-03-01 Project Search & List -->
  <CreateProjectView />

  <!-- DL-03-03: Delete Confirmation (formerly UI-DLG-001) -->
  <DeleteConfirmDialog
    v-if="projectToDelete"
    v-model="showDeleteConfirmDialog"
    :project-code="projectToDelete.code"
    :project-name="projectToDelete.name"
    @confirm="confirmDelete"
  />
</template>
