/**
 * UI-047: Safety Analytics
 * Controller
 */
import { ref, computed, type ComputedRef } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type {
  RAMeetingChartData,
  CompletionChartData,
  OverdueProjectItem,
  DepartmentFilter
} from '../entities/entities'
import { DEPARTMENTS, DIVISIONS, type DepartmentOption } from '../consts/analytics.constants'

export interface SafetyAnalyticsController {
  selectedDivision: ReturnType<typeof ref<string | null>>
  selectedDepartment: ReturnType<typeof ref<string | null>>
  filteredDepartments: ComputedRef<DepartmentOption[]>
  raMeetingChart: ReturnType<typeof ref<RAMeetingChartData[]>>
  completionChart: ReturnType<typeof ref<CompletionChartData[]>>
  overdueProjects: ReturnType<typeof ref<OverdueProjectItem[]>>
  filteredOverdueProjects: ComputedRef<OverdueProjectItem[]>
  tableFilter: ReturnType<typeof ref<{ department: string | null; category: string | null }>>
  isLoading: ReturnType<typeof ref<boolean>>
  load: () => Promise<void>
  handleDivisionChange: (divisionCode: string | null) => void
  handleDepartmentChange: (departmentCode: string | null) => void
  handleChartSegmentClick: (
    chartType: 'raMeeting' | 'completion',
    department: string,
    segment: string
  ) => void
  handleProjectRowClick: (project: OverdueProjectItem) => void
  handleExport: () => Promise<void>
  handleBack: () => void
}

export function useSafetyAnalyticsController(): SafetyAnalyticsController {
  const router = useRouter()

  const selectedDivision = ref<string | null>(null)
  const selectedDepartment = ref<string | null>(null)
  const tableFilter = ref<{ department: string | null; category: string | null }>({
    department: null,
    category: null
  })

  const raMeetingChart = ref<RAMeetingChartData[]>([])
  const completionChart = ref<CompletionChartData[]>([])
  const overdueProjects = ref<OverdueProjectItem[]>([])

  const isLoading = ref(false)

  // Filter departments based on selected division
  const filteredDepartments = computed(() => {
    if (!selectedDivision.value) {
      return []
    }
    return DEPARTMENTS.filter((dept) => dept.divisionCode === selectedDivision.value)
  })

  // Filter overdue projects based on table filter
  const filteredOverdueProjects = computed(() => {
    let filtered = overdueProjects.value

    if (tableFilter.value.department) {
      filtered = filtered.filter((p) => p.department === tableFilter.value.department)
    }

    if (tableFilter.value.category) {
      if (tableFilter.value.category === 'overdue') {
        filtered = filtered.filter((p) => p.category === 'overdue')
      } else if (tableFilter.value.category === 'overdue3Months') {
        filtered = filtered.filter((p) => p.category === 'overdue3Months')
      }
    }

    return filtered
  })

  const load = async () => {
    isLoading.value = true
    try {
      // TODO: Replace with actual API call
      // const response = await safetyAnalyticsApi.getAnalyticsData(selectedDivision.value, selectedDepartment.value)

      // Mock data
      raMeetingChart.value = [
        {
          departmentName: '第1営業部',
          total: 20,
          conducted: 12,
          notConductedBeforeStart: 6,
          notConductedAfterStart: 2
        },
        {
          departmentName: '第2営業部',
          total: 25,
          conducted: 18,
          notConductedBeforeStart: 5,
          notConductedAfterStart: 2
        },
        {
          departmentName: '第3営業部',
          total: 15,
          conducted: 6,
          notConductedBeforeStart: 4,
          notConductedAfterStart: 5
        }
      ]

      completionChart.value = [
        {
          departmentName: '第1営業部',
          total: 30,
          completed: 16,
          onSchedule: 8,
          overdue: 4,
          overdue3Months: 2
        },
        {
          departmentName: '第2営業部',
          total: 35,
          completed: 22,
          onSchedule: 10,
          overdue: 2,
          overdue3Months: 1
        },
        {
          departmentName: '第3営業部',
          total: 28,
          completed: 8,
          onSchedule: 6,
          overdue: 6,
          overdue3Months: 8
        }
      ]

      overdueProjects.value = [
        {
          code: '25-00012',
          name: 'D電気工事',
          manager: '佐藤一郎',
          department: '第3営業部',
          plannedCompletionDate: '2025/10/15',
          daysOverdue: 98,
          category: 'overdue3Months'
        },
        {
          code: '25-00018',
          name: 'E配線工事',
          manager: '田中太郎',
          department: '第2営業部',
          plannedCompletionDate: '2025/11/20',
          daysOverdue: 63,
          category: 'overdue'
        },
        {
          code: '25-00025',
          name: 'F設備工事',
          manager: '山田花子',
          department: '第1営業部',
          plannedCompletionDate: '2025/12/01',
          daysOverdue: 52,
          category: 'overdue'
        },
        {
          code: '25-00031',
          name: 'G電源工事',
          manager: '鈴木次郎',
          department: '第3営業部',
          plannedCompletionDate: '2025/12/10',
          daysOverdue: 43,
          category: 'overdue'
        }
      ]
    } catch (error) {
      console.error('Failed to load safety analytics data:', error)
    } finally {
      isLoading.value = false
    }
  }

  const handleDivisionChange = (divisionCode: string | null) => {
    selectedDivision.value = divisionCode
    selectedDepartment.value = null // Reset department when division changes
    void load()
  }

  const handleDepartmentChange = (departmentCode: string | null) => {
    selectedDepartment.value = departmentCode
    void load()
  }

  const handleChartSegmentClick = (
    chartType: 'raMeeting' | 'completion',
    department: string,
    segment: string
  ) => {
    tableFilter.value = {
      department,
      category: segment
    }
  }

  const handleProjectRowClick = (project: OverdueProjectItem) => {
    // Navigate to project detail or show overview dialog
    router.push({
      name: ROUTE_NAMES.UI_016,
      params: { projectCode: project.code },
      query: { from: 'analytics' }
    })
  }

  const handleExport = async () => {
    try {
      // TODO: Implement Excel export
      console.log('Exporting analytics data...')
      // const response = await safetyAnalyticsApi.exportExcel(selectedDivision.value, selectedDepartment.value)
    } catch (error) {
      console.error('Failed to export analytics data:', error)
    }
  }

  const handleBack = () => {
    goBackHelper(router, ROUTE_NAMES.UI_040)
  }

  return {
    selectedDivision,
    selectedDepartment,
    filteredDepartments,
    raMeetingChart,
    completionChart,
    overdueProjects,
    filteredOverdueProjects,
    tableFilter,
    isLoading,
    load,
    handleDivisionChange,
    handleDepartmentChange,
    handleChartSegmentClick,
    handleProjectRowClick,
    handleExport,
    handleBack
  }
}
