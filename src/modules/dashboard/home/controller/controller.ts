import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'
import { useUserStore } from '@/stores/user'
import { useCreateProjectController } from '@/modules/project/create'
import type {
  AffairsProjectItem,
  ApproverProjectItem,
  DashboardTableHeader,
  ProjectItem,
  SafetyProjectItem,
  SystemActivitiesItem,
  SummaryCard,
  CMProjectItem
} from '../entities/entities'
import {
  PROJECT_SUMMARY,
  RECENT_PROJECTS,
  TABLE_HEADERS,
  INPUT_USER_SUMMARY,
  CM_SUMMARY,
  INPUT_USER_PROJECTS,
  CM_PROJECTS,
  INPUT_USER_TABLE_HEADERS,
  CM_TABLE_HEADERS,
  APPROVER_PENDING_APPROVALS,
  SAFETY_PROJECTS,
  AFFAIRS_PROJECTS,
  SYSTEM_ACTIVITIES_DATA
} from '../consts/dashboard.constants'
import createDashboardRepository from '../repository/repository'
import createFetchDashboardUseCase from '../usecases/fetch-dashboard.usecase'
import createFetchDashboardSummaryUseCase from '../usecases/fetch-summary.usecase'
import type { DashboardRepository } from '../repository/repository.interface'

interface DashboardController {
  serverTime: Ref<string>
  summary: Ref<string>
  formattedTime: Ref<string>

  user: Ref<User | null>
  projectSummary: Ref<SummaryCard[]>
  recentProjects: Ref<ProjectItem[]>
  tableHeaders: Ref<DashboardTableHeader[]>

  isInputUser: Ref<boolean>
  isConstructionManager: Ref<boolean>
  isApprover: Ref<boolean>
  isSafetyOfficer: Ref<boolean>
  isGeneralAffairs: Ref<boolean>
  isAdministrator: Ref<boolean>

  inputUserSummary: Ref<SummaryCard[]>
  cmSummary: Ref<SummaryCard[]>
  inputUserProjects: Ref<ProjectItem[]>
  cmProjects: Ref<CMProjectItem[]>
  approverProjects: Ref<ApproverProjectItem[]>
  safetyProjects: Ref<SafetyProjectItem[]>
  affairsProjects: Ref<AffairsProjectItem[]>
  systemActivities: Ref<SystemActivitiesItem[]>
  inputUserTableHeaders: Ref<DashboardTableHeader[]>
  cmTableHeaders: Ref<DashboardTableHeader[]>

  isLoading: Ref<boolean>
  errorMessage: Ref<string | null>
  currentPerspectiveRole: Ref<string | null>

  load: () => Promise<void>
  goToNewProject: () => void
  goToSearchProject: () => void
  goToProjectDetail: (project: ProjectItem) => void
  goToProjectList: () => void
  goToRACreation: () => void
  goToCMEdit: (project: CMProjectItem) => void
  goToCMDetail: (project: CMProjectItem) => void
  goToPendingApprovalsList: () => void
  goToApprovalHistory: () => void
  goToApproveReject: (project: ApproverProjectItem) => void
  goToRAMeetingManagement: () => void
  goToSendReminder: () => void
  goToSafetyReport: () => void
  goToSafetySearchProject: () => void
  goToSafetyDetail: (project: SafetyProjectItem) => void
  goToSafetyReminder: (project: SafetyProjectItem) => void
  goToInsuranceList: () => void
  goToInsuranceApplication: () => void
  goToLaborInsuranceReport: () => void
  goToAffairsApplication: (project: AffairsProjectItem) => void
  goToAffairsDetail: (project: AffairsProjectItem) => void
  goToUserManagement: () => void
  goToSystemSettings: () => void
  goToApprovalRouteSettings: () => void
  goToSystemReport: () => void
  goToAuditLogDetail: () => void
  goToSignboardTemplate: () => void
}

interface DashboardControllerDeps {
  dashboardRepository?: DashboardRepository
}

const createDashboardControllerStore = (deps: DashboardControllerDeps = {}) =>
  defineStore('dashboardController', (): DashboardController => {
    const dashboardRepository = deps.dashboardRepository ?? createDashboardRepository()
    const fetchDashboardUseCase = createFetchDashboardUseCase(dashboardRepository)
    const fetchDashboardSummaryUseCase = createFetchDashboardSummaryUseCase(dashboardRepository)

    const router = useRouter()

    const serverTime = ref<string>('')
    const summary = ref<string>('')

    const user = ref<User | null>(null)
    const projectSummary = ref<SummaryCard[]>(PROJECT_SUMMARY)
    const recentProjects = ref<ProjectItem[]>(RECENT_PROJECTS)
    const tableHeaders = ref<DashboardTableHeader[]>(TABLE_HEADERS)

    // Get user store for selected role view (FR23 - session locked)
    const userStore = useUserStore()

    // Get actual user roles
    const isInputUser = computed(() => user.value?.roles?.includes('INPUT_USER') ?? false)
    const isConstructionManager = computed(
      () => user.value?.roles?.includes('CONSTRUCTION_MANAGER') ?? false
    )
    const isApprover = computed(() => user.value?.roles?.includes('APPROVER') ?? false)
    const isSafetyOfficer = computed(() => user.value?.roles?.includes('OFFICER') ?? false)
    const isGeneralAffairs = computed(() => user.value?.roles?.includes('AFFAIRS') ?? false)
    const isAdministrator = computed(() => user.value?.roles?.includes('ADMINISTRATOR') ?? false)

    // FR23: Current role based on selectedRoleView (if available) or actual role
    // This determines which dashboard to display
    const currentPerspectiveRole = computed(() => {
      // If user has selected a role view (SO/Admin), use that
      if (userStore.selectedRoleView) {
        return userStore.selectedRoleView
      }
      // Otherwise use actual user role
      if (isAdministrator.value) return 'ADMINISTRATOR'
      if (isApprover.value) return 'APPROVER'
      if (isConstructionManager.value) return 'CONSTRUCTION_MANAGER'
      if (isInputUser.value) return 'INPUT_USER'
      if (isSafetyOfficer.value) return 'OFFICER'
      if (isGeneralAffairs.value) return 'GENERAL_AFFAIRS'
      return null
    })

    const inputUserSummary = ref<SummaryCard[]>(INPUT_USER_SUMMARY)
    const cmSummary = ref<SummaryCard[]>(CM_SUMMARY)
    const inputUserProjects = ref<ProjectItem[]>(INPUT_USER_PROJECTS)
    const cmProjects = ref<CMProjectItem[]>(CM_PROJECTS)
    const approverProjects = ref<ApproverProjectItem[]>(APPROVER_PENDING_APPROVALS)
    const safetyProjects = ref<SafetyProjectItem[]>(SAFETY_PROJECTS)
    const affairsProjects = ref<AffairsProjectItem[]>(AFFAIRS_PROJECTS)
    const systemActivities = ref<SystemActivitiesItem[]>(SYSTEM_ACTIVITIES_DATA)
    const inputUserTableHeaders = ref<DashboardTableHeader[]>(INPUT_USER_TABLE_HEADERS)
    const cmTableHeaders = ref<DashboardTableHeader[]>(CM_TABLE_HEADERS)

    const isLoading = ref(false)
    const errorMessage = ref<string | null>(null)

    const formattedTime = computed(() => {
      if (!serverTime.value) return ''
      return new Date(serverTime.value).toLocaleString()
    })

    const loadUserFromStorage = () => {
      const userData = localStorage.getItem(STORAGE_KEYS.USER)
      if (!userData) {
        user.value = null
        return
      }

      try {
        user.value = JSON.parse(userData) as User
      } catch (e) {
        console.error('Failed to parse stored user', e)
        user.value = null
      }
    }

    const load = async () => {
      isLoading.value = true
      errorMessage.value = null

      loadUserFromStorage()

      try {
        const timeData = await fetchDashboardUseCase.execute()
        serverTime.value = timeData.serverTime

        const summaryData = await fetchDashboardSummaryUseCase.execute()
        summary.value = `Users: ${summaryData.totalUsers} - Active sessions: ${summaryData.activeSessions}`
      } catch (e) {
        errorMessage.value = 'Unable to load dashboard data'
        console.error('Dashboard load error', e)
      } finally {
        isLoading.value = false
      }
    }

    const goToNewProject = () => {
      // Navigate to Step 1 (UI-012)
      router.push({ name: ROUTE_NAMES.UI_012 })
    }

    const goToSearchProject = () => {
      router.push({ name: ROUTE_NAMES.UI_010 })
    }

    const goToProjectDetail = (project: ProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code },
        query: { from: 'dashboard' }
      })
    }

    const goToProjectList = () => {
      router.push({ name: ROUTE_NAMES.UI_010 })
    }

    const goToRACreation = () => {
      console.log('goToRACreation')
      router.push({ name: ROUTE_NAMES.UI_014 })
    }

    const goToCMEdit = (project: CMProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_019,
        params: { projectCode: project.code }
      })
    }

    const goToCMDetail = (project: CMProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code },
        query: { from: 'dashboard' }
      })
    }

    const goToPendingApprovalsList = () => {
      router.push({ name: ROUTE_NAMES.UI_030 })
    }

    const goToApprovalHistory = () => {
      router.push({ name: ROUTE_NAMES.UI_032_OWN })
    }

    const goToApproveReject = (project: ApproverProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_031,
        params: { projectCode: project.code }
      })
    }

    const goToRAMeetingManagement = () => {
      router.push({ name: ROUTE_NAMES.UI_041 })
    }

    const goToSendReminder = () => {
      router.push({ name: ROUTE_NAMES.UI_042 })
    }

    const goToSafetyReport = () => {
      router.push({ name: ROUTE_NAMES.UI_044 })
    }

    // UI-051 REMOVED: Now navigates to UI-050 (Labor Insurance Dashboard)
    const goToSafetySearchProject = () => {
      router.push({ name: ROUTE_NAMES.UI_050 })
    }

    const goToSafetyDetail = (project: SafetyProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code },
        query: { from: 'dashboard' }
      })
    }

    const goToSafetyReminder = (project: SafetyProjectItem) => {
      router.push({ name: ROUTE_NAMES.UI_042 })
    }

    const goToInsuranceList = () => {
      router.push({ name: ROUTE_NAMES.SC_02_03 })
    }

    const goToInsuranceApplication = () => {
      router.push({ name: ROUTE_NAMES.SC_02_03 })
    }

    const goToLaborInsuranceReport = () => {
      router.push({ name: ROUTE_NAMES.UI_053 })
    }

    const goToAffairsApplication = (project: AffairsProjectItem) => {
      router.push({ name: ROUTE_NAMES.SC_02_03 })
    }

    const goToAffairsDetail = (project: AffairsProjectItem) => {
      router.push({
        name: ROUTE_NAMES.UI_016,
        params: { projectCode: project.code },
        query: { from: 'dashboard' }
      })
    }

    const goToUserManagement = () => {
      router.push({ name: ROUTE_NAMES.UI_056 })
    }

    const goToSystemSettings = () => {
      router.push({ name: ROUTE_NAMES.UI_062 })
    }

    const goToSignboardTemplate = () => {
      router.push({ name: ROUTE_NAMES.UI_080 })
    }

    const goToApprovalRouteSettings = () => {
      router.push({ name: ROUTE_NAMES.UI_045 })
    }

    const goToSystemReport = () => {
      router.push({ name: ROUTE_NAMES.UI_063 })
    }

    const goToAuditLogDetail = () => {
      router.push({ name: ROUTE_NAMES.UI_064 })
    }

    return {
      serverTime,
      summary,
      formattedTime,
      user,
      projectSummary,
      recentProjects,
      tableHeaders,
      isInputUser,
      isConstructionManager,
      isApprover,
      isSafetyOfficer,
      isGeneralAffairs,
      isAdministrator,
      inputUserSummary,
      cmSummary,
      inputUserProjects,
      cmProjects,
      approverProjects,
      safetyProjects,
      affairsProjects,
      systemActivities,
      inputUserTableHeaders,
      cmTableHeaders,
      isLoading,
      errorMessage,
      currentPerspectiveRole,

      load,
      goToNewProject,
      goToSearchProject,
      goToProjectDetail,
      goToProjectList,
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
    }
  })

export const useDashboardController = createDashboardControllerStore()
export const createDashboardControllerWithDeps = createDashboardControllerStore
