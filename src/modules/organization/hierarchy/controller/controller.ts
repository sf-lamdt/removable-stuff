/**
 * UI-033: Org Hierarchy Approval Route View
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type { DepartmentHierarchy, Division, Department, Section } from '../entities/entities'
import {
  DEPARTMENTS,
  MOCK_HIERARCHY_DATA,
  MOCK_DIVISIONS,
  MOCK_DEPARTMENTS,
  MOCK_SECTIONS
} from '../consts/hierarchy.constants'

interface OrgHierarchyController {
  // State (legacy - kept for backward compatibility)
  departments: Ref<string[]>
  selectedDepartment: Ref<string>
  hierarchy: Ref<DepartmentHierarchy | null>
  isLoading: Ref<boolean>
  errors: Ref<Record<string, string>>

  // 3-level hierarchy state (v6.1)
  divisions: Ref<Division[]>
  departmentsByDivision: Ref<Department[]>
  sectionsByDepartment: Ref<Section[]>
  selectedDivision: Ref<string | null>
  selectedDepartmentId: Ref<string | null>
  selectedSectionId: Ref<string | null>

  // Computed
  divisionItems: Ref<Array<{ title: string; value: string }>>
  departmentItems: Ref<Array<{ title: string; value: string }>>
  sectionItems: Ref<Array<{ title: string; value: string }>>
  departmentSearchItems: Ref<Array<{ title: string; value: string }>>

  // Actions
  initialize: () => Promise<void>
  loadHierarchy: (sectionId: string) => Promise<void>
  handleDepartmentChange: (department: string) => void
  handleDivisionChange: (divisionId: string | null) => void
  handleDepartmentIdChange: (departmentId: string | null) => void
  handleSectionChange: (sectionId: string | null) => void
  handleBack: () => void
}

interface OrgHierarchyControllerDeps {}

const createOrgHierarchyControllerStore = (deps: OrgHierarchyControllerDeps = {}) =>
  defineStore('orgHierarchyController', (): OrgHierarchyController => {
    const router = useRouter()
    const route = useRoute()

    // State (legacy)
    const departments = ref<string[]>(DEPARTMENTS)
    const selectedDepartment = ref<string>('営業部')
    const hierarchy = ref<DepartmentHierarchy | null>(null)
    const isLoading = ref(false)
    const errors = ref<Record<string, string>>({})

    // 3-level hierarchy state (v6.1)
    const divisions = ref<Division[]>(MOCK_DIVISIONS)
    const selectedDivision = ref<string | null>(null)
    const selectedDepartmentId = ref<string | null>(null)
    const selectedSectionId = ref<string | null>(null)

    // Computed: Filter departments by selected division
    const departmentsByDivision = computed(() => {
      if (!selectedDivision.value) return []
      return MOCK_DEPARTMENTS.filter((dept) => dept.divisionId === selectedDivision.value)
    })

    // Computed: Filter sections by selected department
    const sectionsByDepartment = computed(() => {
      if (!selectedDepartmentId.value) return []
      return MOCK_SECTIONS.filter((sec) => sec.departmentId === selectedDepartmentId.value)
    })

    // Computed: Dropdown items
    const divisionItems = computed(() =>
      divisions.value.map((div) => ({ title: div.name, value: div.id }))
    )

    const departmentItems = computed(() =>
      departmentsByDivision.value.map((dept) => ({ title: dept.name, value: dept.id }))
    )

    const sectionItems = computed(() =>
      sectionsByDepartment.value.map((sec) => ({ title: sec.name, value: sec.id }))
    )

    // v6.6: Single autocomplete items showing full path (本部 > 部 > 課)
    const departmentSearchItems = computed(() =>
      MOCK_SECTIONS.map((sec) => {
        const dept = MOCK_DEPARTMENTS.find((d) => d.id === sec.departmentId)
        const div = dept ? MOCK_DIVISIONS.find((v) => v.id === dept.divisionId) : undefined
        const titleParts = [div?.name, dept?.name, sec.name].filter(Boolean) as string[]
        return {
          title: titleParts.join(' > '),
          value: sec.id
        }
      })
    )

    // Actions
    const initialize = async () => {
      isLoading.value = true
      errors.value = {}

      try {
        // Load divisions (no hierarchy loaded until section is selected)
        // Optionally: auto-select first division for demo
        // if (divisions.value.length > 0 && !selectedDivision.value) {
        //   selectedDivision.value = divisions.value[0].id
        // }
      } catch (error) {
        console.error('Failed to initialize:', error)
        errors.value.general = '組織階層の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadHierarchy = async (sectionId: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 300))

        hierarchy.value = MOCK_HIERARCHY_DATA[sectionId] || null

        if (!hierarchy.value) {
          errors.value.general = '選択した課の組織階層が見つかりませんでした'
        }
      } catch (error) {
        console.error('Failed to load hierarchy:', error)
        errors.value.general = '組織階層の読み込みに失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const handleDivisionChange = (divisionId: string | null) => {
      selectedDivision.value = divisionId
      // Reset department and section when division changes
      selectedDepartmentId.value = null
      selectedSectionId.value = null
      hierarchy.value = null
    }

    const handleDepartmentIdChange = (departmentId: string | null) => {
      selectedDepartmentId.value = departmentId
      // Reset section when department changes
      selectedSectionId.value = null
      hierarchy.value = null
    }

    const handleSectionChange = (sectionId: string | null) => {
      selectedSectionId.value = sectionId
      if (sectionId) {
        void loadHierarchy(sectionId)
      } else {
        hierarchy.value = null
      }
    }

    const handleDepartmentChange = (department: string) => {
      selectedDepartment.value = department
      void loadHierarchy(department)
    }

    const handleBack = () => {
      // Check if there's a referrer in query params
      const from = route.query.from as string

      if (from === ROUTE_NAMES.UI_040) {
        // Return to Safety Dashboard
        router.push({ name: ROUTE_NAMES.UI_040 })
      } else if (from === ROUTE_NAMES.UI_060) {
        // Return to Admin Dashboard
        router.push({ name: ROUTE_NAMES.UI_060 })
      } else {
        // Fallback: use helper to go back in history or default to dashboard
        goBackHelper(router, ROUTE_NAMES.DASHBOARD)
      }
    }

    return {
      // Legacy state
      departments,
      selectedDepartment,
      hierarchy,
      isLoading,
      errors,
      // 3-level hierarchy state
      divisions,
      departmentsByDivision,
      sectionsByDepartment,
      selectedDivision,
      selectedDepartmentId,
      selectedSectionId,
      // Computed
      divisionItems,
      departmentItems,
      sectionItems,
      departmentSearchItems,
      // Actions
      initialize,
      loadHierarchy,
      handleDepartmentChange,
      handleDivisionChange,
      handleDepartmentIdChange,
      handleSectionChange,
      handleBack
    }
  })

export const useOrgHierarchyController = createOrgHierarchyControllerStore()
export const createOrgHierarchyControllerWithDeps = createOrgHierarchyControllerStore
