/**
 * UI-040: Safety Dashboard
 * Controller
 */
import { ref, computed, type ComputedRef } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type {
  RAMeetingStatus,
  ProjectStatusSummary,
  SafetyProjectItem,
  RiskFlag
} from '../entities/entities'
import { PROJECT_STATUS_SUMMARY } from '../consts/dashboard.constants'

export interface SafetyDashboardController {
  raMeetingStatus: ReturnType<typeof ref<RAMeetingStatus>>
  projectStatusSummary: ReturnType<typeof ref<ProjectStatusSummary[]>>
  projects: ReturnType<typeof ref<SafetyProjectItem[]>>
  filteredProjects: ComputedRef<SafetyProjectItem[]>
  selectedRiskFlags: ReturnType<typeof ref<Set<RiskFlag>>>
  isLoading: ReturnType<typeof ref<boolean>>
  load: () => Promise<void>
  handleSummaryCardClick: (summary: ProjectStatusSummary) => void
  handleRAMeetingClick: () => void
  handleProjectRowClick: (project: SafetyProjectItem) => void
  handleQuickAction: (route: string) => void
  handleBack: () => void
  toggleRiskFlag: (flag: RiskFlag) => void
}

export function useSafetyDashboardController(): SafetyDashboardController {
  const router = useRouter()

  const raMeetingStatus = ref<RAMeetingStatus>({
    notConducted: 0
  })

  const projectStatusSummary = ref<ProjectStatusSummary[]>(PROJECT_STATUS_SUMMARY)

  const projects = ref<SafetyProjectItem[]>([])

  const selectedRiskFlags = ref<Set<RiskFlag>>(new Set())

  const isLoading = ref(false)

  // Filter projects by timing rules and risk flags
  const filteredProjects = computed(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    return projects.value.filter((project) => {
      // Timing filter: 作業開始日 - 14 days <= today <= 作業終了予定日
      const startDate = new Date(project.startDate)
      const endDate = project.endDate ? new Date(project.endDate) : null
      const twoWeeksBeforeStart = new Date(startDate)
      twoWeeksBeforeStart.setDate(twoWeeksBeforeStart.getDate() - 14)

      const isInTimeRange = twoWeeksBeforeStart <= today && (!endDate || today <= endDate)

      if (!isInTimeRange) {
        return false
      }

      // Risk flag filter: OR logic - show if matches ANY selected filter
      if (selectedRiskFlags.value.size === 0) {
        return true
      }

      return Array.from(selectedRiskFlags.value).some((flag) => project.riskFlags.includes(flag))
    })
  })

  const load = async () => {
    isLoading.value = true
    try {
      // TODO: Replace with actual API call
      // const response = await safetyDashboardApi.getDashboardData()

      // Mock data for now
      raMeetingStatus.value = {
        notConducted: 15
      }

      projectStatusSummary.value = [
        { text: '一時保存', count: 5, color: 'yellow', status: '一時保存' },
        { text: '申請待ち', count: 3, color: 'orange', status: '申請待ち' },
        { text: '申請中', count: 8, color: 'info', status: '申請中' }
      ]

      // Mock projects with risk flags
      const today = new Date()
      const twoWeeksFromNow = new Date(today)
      twoWeeksFromNow.setDate(twoWeeksFromNow.getDate() + 14)

      projects.value = [
        {
          code: '25-00001',
          name: 'A電気工事',
          manager: '山田太郎',
          raMeeting: '実施済',
          startDate: '2026/02/01',
          status: '承認後',
          riskFlags: ['electric_shock', 'heavy_objects']
        },
        {
          code: '25-00002',
          name: 'B配線工事',
          manager: '田中花子',
          raMeeting: '未実施',
          startDate: '2026/01/28',
          status: '承認後',
          riskFlags: ['falls']
        },
        {
          code: '25-00003',
          name: 'C設備工事',
          manager: '鈴木一郎',
          raMeeting: '実施済',
          startDate: '2026/02/05',
          status: '申請中',
          riskFlags: ['ten_or_more_workers']
        }
      ]
    } catch (error) {
      console.error('Failed to load safety dashboard data:', error)
    } finally {
      isLoading.value = false
    }
  }

  const handleSummaryCardClick = (summary: ProjectStatusSummary) => {
    if (summary.status) {
      router.push({
        name: ROUTE_NAMES.UI_010,
        query: { status: summary.status }
      })
    }
  }

  const handleRAMeetingClick = () => {
    // Navigate to UI-041 with 未実施 tab filter
    router.push({
      name: ROUTE_NAMES.UI_041,
      query: { tab: 'notConducted' }
    })
  }

  const toggleRiskFlag = (flag: RiskFlag) => {
    if (selectedRiskFlags.value.has(flag)) {
      selectedRiskFlags.value.delete(flag)
    } else {
      selectedRiskFlags.value.add(flag)
    }
    // Trigger reactivity
    selectedRiskFlags.value = new Set(selectedRiskFlags.value)
  }

  const handleProjectRowClick = (project: SafetyProjectItem) => {
    router.push({
      name: ROUTE_NAMES.UI_016,
      params: { projectCode: project.code },
      query: { from: 'dashboard' }
    })
  }

  const handleQuickAction = (route: string) => {
    if (route === ROUTE_NAMES.UI_033) {
      // Add referrer info when navigating to org hierarchy
      router.push({
        name: route as any,
        query: { from: ROUTE_NAMES.UI_040 }
      })
    } else {
      router.push({ name: route as any })
    }
  }

  const handleBack = () => {
    router.push({ name: ROUTE_NAMES.DASHBOARD })
  }

  return {
    raMeetingStatus,
    projectStatusSummary,
    projects,
    filteredProjects,
    selectedRiskFlags,
    isLoading,
    load,
    handleSummaryCardClick,
    handleRAMeetingClick,
    handleProjectRowClick,
    handleQuickAction,
    handleBack,
    toggleRiskFlag
  }
}
