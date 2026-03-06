/**
 * UI-016: Step 5 - RA Hazard Analysis (作業工程のリスクアセスメント記録表)
 * Pinia controller - Updated to match FR8 specification
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type {
  WorkProcess,
  HazardRow,
  HazardAnalysisData,
  MasterDataItem
} from '../entities/entities'
import {
  STEP5_INDICATORS,
  MOCK_WORK_PROCESSES,
  generateId,
  calculateRiskScore,
  calculateRiskRank,
  calculateResidualProbability
} from '../consts/step5.constants'
import { getVisitedSteps, markStepAsVisited } from '../../helpers/visited-steps'

interface Step5Controller {
  // State
  hazardData: Ref<HazardAnalysisData>
  isLoading: Ref<boolean>
  isSaving: Ref<boolean>
  isSubmitting: Ref<boolean>
  showHazardSelectionDialog: Ref<boolean>
  showMitigationSelectionDialog: Ref<boolean>
  selectedProcessId: Ref<string | null>
  selectedRowId: Ref<string | null>
  currentSelectionValue: Ref<string>
  errors: Ref<Record<string, string>>
  isDirty: Ref<boolean>
  showCancelDialog: Ref<boolean>

  // Computed
  stepIndicators: Ref<any[]>
  totalProcesses: Ref<number>
  totalHazardRows: Ref<number>

  // Actions
  initialize: (projectCode: string, raMode: string) => Promise<void>
  loadHazardData: (projectCode: string) => Promise<void>
  addWorkProcess: () => void
  updateWorkProcess: (id: string, processName: string) => void
  clearWorkProcess: (id: string) => void
  deleteWorkProcess: (id: string) => void
  openHazardSelection: (processId: string, rowId: string) => void
  openMitigationSelection: (processId: string, rowId: string) => void
  confirmHazardSelection: (item: MasterDataItem) => void
  confirmMitigationSelection: (item: MasterDataItem) => void
  updateHazardRow: (processId: string, rowId: string, field: string, value: any) => void
  copyHazardRow: (processId: string, targetRowId: string, sourceRowId: string) => void
  copyMitigationRow: (processId: string, targetRowId: string, sourceRowId: string) => void
  validate: () => boolean
  handleSaveDraft: () => Promise<void>
  handleBack: () => void
  handleSaveDraftAndNavigate: () => Promise<void>
  handleDiscardAndNavigate: () => void
  cancelCancelAction: () => void
  handleSubmit: () => void
  handleGoToBasicInfo: () => void
  handleGoToPrecondition: () => void
}

interface Step5ControllerDeps {
  // For future repository injection
}

const createStep5ControllerStore = (deps: Step5ControllerDeps = {}) =>
  defineStore('step5Controller', (): Step5Controller => {
    const router = useRouter()
    const route = useRoute()

    // State
    const hazardData = ref<HazardAnalysisData>({
      projectCode: '',
      raMode: '',
      workLocationPillar: '',
      workProcesses: []
    })

    const isLoading = ref(false)
    const isSaving = ref(false)
    const isSubmitting = ref(false)
    const showHazardSelectionDialog = ref(false)
    const showMitigationSelectionDialog = ref(false)
    const selectedProcessId = ref<string | null>(null)
    const selectedRowId = ref<string | null>(null)
    const currentSelectionValue = ref<string>('')
    const errors = ref<Record<string, string>>({})
    const isDirty = ref(false)
    const showCancelDialog = ref(false)

    // Computed
    const stepIndicators = computed(() => {
      const indicators = [...STEP5_INDICATORS]
      const projectCode = route.query.projectCode as string | undefined
      const currentStep = 5

      const visitedSteps = projectCode ? getVisitedSteps(projectCode) : []

      if (projectCode) {
        indicators.forEach((indicator, index) => {
          const isVisited = visitedSteps.includes(indicator.step)
          const shouldBeAccessible =
            indicator.isCompleted || indicator.step <= currentStep || isVisited
          if (shouldBeAccessible) {
            indicators[index] = {
              ...indicator,
              isAccessible: true
            }
          }
        })
      }

      return indicators
    })

    const totalProcesses = computed(() => hazardData.value.workProcesses.length)
    const totalHazardRows = computed(() => {
      return hazardData.value.workProcesses.reduce(
        (sum, process) => sum + process.hazardRows.length,
        0
      )
    })

    // Actions
    const initialize = async (projectCode: string, raMode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        hazardData.value.projectCode = projectCode
        hazardData.value.raMode = raMode
        hazardData.value.workLocationPillar = 'A-1' // Mock data
        await loadHazardData(projectCode)
        isDirty.value = false

        markStepAsVisited(projectCode, 5)
      } catch (error) {
        console.error('Failed to initialize Step 5:', error)
        errors.value.general = '初期化に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadHazardData = async (projectCode: string) => {
      await new Promise((resolve) => setTimeout(resolve, 500))

      hazardData.value.workProcesses = MOCK_WORK_PROCESSES.map((process) => ({
        ...process,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
    }

    const addWorkProcess = () => {
      const newProcess: WorkProcess = {
        id: generateId(),
        processName: '',
        hazardRows: [],
        createdAt: new Date()
      }

      hazardData.value.workProcesses.push(newProcess)
      isDirty.value = true
    }

    const updateWorkProcess = (id: string, processName: string) => {
      const process = hazardData.value.workProcesses.find((p) => p.id === id)
      if (process) {
        process.processName = processName
        process.updatedAt = new Date()
        isDirty.value = true
      }
    }

    const clearWorkProcess = (id: string) => {
      const process = hazardData.value.workProcesses.find((p) => p.id === id)
      if (process) {
        process.hazardRows = []
        isDirty.value = true
      }
    }

    const deleteWorkProcess = (id: string) => {
      const index = hazardData.value.workProcesses.findIndex((p) => p.id === id)
      if (index !== -1) {
        hazardData.value.workProcesses.splice(index, 1)
        isDirty.value = true
      }
    }

    const openHazardSelection = (processId: string, rowId: string) => {
      selectedProcessId.value = processId
      selectedRowId.value = rowId

      // Get current value if row exists
      const process = hazardData.value.workProcesses.find((p) => p.id === processId)
      if (process) {
        const row = process.hazardRows.find((r) => r.id === rowId)
        if (row && row.hazardSource.hazardDescription) {
          currentSelectionValue.value = `${row.hazardSource.majorCategory} > ${row.hazardSource.mediumCategory} > ${row.hazardSource.minorCategory} : ${row.hazardSource.hazardDescription}`
        } else {
          currentSelectionValue.value = ''
        }
      }

      showHazardSelectionDialog.value = true
    }

    const confirmHazardSelection = (item: MasterDataItem) => {
      if (!selectedProcessId.value || !selectedRowId.value) return

      const process = hazardData.value.workProcesses.find((p) => p.id === selectedProcessId.value)
      if (!process) return

      let row = process.hazardRows.find((r) => r.id === selectedRowId.value)

      // If row doesn't exist (temp row), create a new one
      if (!row || selectedRowId.value.startsWith('temp-')) {
        row = {
          id: generateId(),
          hazardSource: {
            majorCategory: item.majorCategory,
            mediumCategory: item.mediumCategory,
            minorCategory: item.minorCategory,
            hazardDescription: item.hazardDescription
          },
          riskBefore: {
            severity: item.severity,
            probability: item.probability,
            score: calculateRiskScore(item.severity, item.probability),
            rank: calculateRiskRank(calculateRiskScore(item.severity, item.probability))
          },
          mitigation: {
            description: ''
          },
          riskAfter: {
            severityAfter: 0,
            estimate: item.probability, // Auto-copy from 可能性 (Before)
            measureFeasibility: 0,
            probabilityAfter: 0,
            scoreAfter: 0,
            rankAfter: ''
          },
          createdAt: new Date()
        }
        process.hazardRows.push(row)
      } else {
        // Update existing row
        row.hazardSource = {
          majorCategory: item.majorCategory,
          mediumCategory: item.mediumCategory,
          minorCategory: item.minorCategory,
          hazardDescription: item.hazardDescription
        }
        row.riskBefore = {
          severity: item.severity,
          probability: item.probability,
          score: calculateRiskScore(item.severity, item.probability),
          rank: calculateRiskRank(calculateRiskScore(item.severity, item.probability))
        }
        row.updatedAt = new Date()
      }

      showHazardSelectionDialog.value = false
      selectedProcessId.value = null
      selectedRowId.value = null
      currentSelectionValue.value = ''
      isDirty.value = true
    }

    const openMitigationSelection = (processId: string, rowId: string) => {
      selectedProcessId.value = processId
      selectedRowId.value = rowId

      // Get current value if row exists
      const process = hazardData.value.workProcesses.find((p) => p.id === processId)
      if (process) {
        const row = process.hazardRows.find((r) => r.id === rowId)
        if (row && row.mitigation.description) {
          currentSelectionValue.value = row.mitigation.description
        } else {
          currentSelectionValue.value = ''
        }
      }

      showMitigationSelectionDialog.value = true
    }

    const confirmMitigationSelection = (item: MasterDataItem) => {
      if (!selectedProcessId.value || !selectedRowId.value) return

      const process = hazardData.value.workProcesses.find((p) => p.id === selectedProcessId.value)
      if (!process) return

      let row = process.hazardRows.find((r) => r.id === selectedRowId.value)

      // If row doesn't exist (temp row), create a new one
      if (!row || selectedRowId.value.startsWith('temp-')) {
        row = {
          id: generateId(),
          hazardSource: {
            majorCategory: '',
            mediumCategory: '',
            minorCategory: '',
            hazardDescription: ''
          },
          riskBefore: {
            severity: 0,
            probability: 0,
            score: 0,
            rank: ''
          },
          mitigation: {
            description: item.mitigationDescription
          },
          riskAfter: {
            severityAfter: item.severityAfter,
            estimate: item.estimate,
            measureFeasibility: item.measureFeasibility,
            probabilityAfter: calculateResidualProbability(item.estimate, item.measureFeasibility),
            scoreAfter: item.severityAfter + calculateResidualProbability(item.estimate, item.measureFeasibility),
            rankAfter: calculateRiskRank(item.severityAfter + calculateResidualProbability(item.estimate, item.measureFeasibility))
          },
          createdAt: new Date()
        }
        process.hazardRows.push(row)
      } else {
        row.mitigation.description = item.mitigationDescription
        row.riskAfter = {
          severityAfter: item.severityAfter,
          estimate: item.estimate,
          measureFeasibility: item.measureFeasibility,
          probabilityAfter: calculateResidualProbability(item.estimate, item.measureFeasibility),
          scoreAfter: item.severityAfter + calculateResidualProbability(item.estimate, item.measureFeasibility),
          rankAfter: calculateRiskRank(item.severityAfter + calculateResidualProbability(item.estimate, item.measureFeasibility))
        }
        row.updatedAt = new Date()
      }

      showMitigationSelectionDialog.value = false
      selectedProcessId.value = null
      selectedRowId.value = null
      currentSelectionValue.value = ''
      isDirty.value = true
    }

    const updateHazardRow = (processId: string, rowId: string, field: string, value: any) => {
      const process = hazardData.value.workProcesses.find((p) => p.id === processId)
      if (!process) return

      const row = process.hazardRows.find((r) => r.id === rowId)
      if (!row) return

      // Handle nested field updates
      const fieldParts = field.split('.')
      if (fieldParts.length === 2 && fieldParts[0] && fieldParts[1]) {
        const section = fieldParts[0]
        const subfield = fieldParts[1]
        ;(row as any)[section][subfield] = value
      } else {
        ;(row as any)[field] = value
      }

      // Auto-recalculate scores based on changed field (per DD v3.0)
      // リスク評価 (Before): score = severity + probability
      if (field === 'riskBefore.severity' || field === 'riskBefore.probability') {
        row.riskBefore.score = calculateRiskScore(row.riskBefore.severity, row.riskBefore.probability)
        row.riskBefore.rank = calculateRiskRank(row.riskBefore.score)
        // Also auto-update estimate in riskAfter
        row.riskAfter.estimate = row.riskBefore.probability
      }

      // リスク再評価 (After): score = severityAfter + probabilityAfter
      // probabilityAfter = MAX(1, estimate + measureFeasibility)
      if (field === 'riskAfter.severityAfter' || field === 'riskAfter.measureFeasibility') {
        row.riskAfter.probabilityAfter = calculateResidualProbability(
          row.riskAfter.estimate,
          row.riskAfter.measureFeasibility
        )
        row.riskAfter.scoreAfter = row.riskAfter.severityAfter + row.riskAfter.probabilityAfter
        row.riskAfter.rankAfter = calculateRiskRank(row.riskAfter.scoreAfter)
      }

      row.updatedAt = new Date()
      isDirty.value = true
    }

    // Copy hazard data from source row to target row
    const copyHazardRow = (processId: string, targetRowId: string, sourceRowId: string) => {
      const process = hazardData.value.workProcesses.find((p) => p.id === processId)
      if (!process) return

      const sourceRow = process.hazardRows.find((r) => r.id === sourceRowId)
      const targetRow = process.hazardRows.find((r) => r.id === targetRowId)
      if (!sourceRow || !targetRow) return

      // Copy hazard source fields
      targetRow.hazardSource = {
        ...sourceRow.hazardSource
      }

      // Copy risk before fields
      targetRow.riskBefore = {
        ...sourceRow.riskBefore
      }

      // Auto-calculate score and rank
      targetRow.riskBefore.score = calculateRiskScore(
        targetRow.riskBefore.severity,
        targetRow.riskBefore.probability
      )
      targetRow.riskBefore.rank = calculateRiskRank(targetRow.riskBefore.score)

      targetRow.updatedAt = new Date()
      isDirty.value = true
    }

    // Copy mitigation data from source row to target row
    const copyMitigationRow = (processId: string, targetRowId: string, sourceRowId: string) => {
      const process = hazardData.value.workProcesses.find((p) => p.id === processId)
      if (!process) return

      const sourceRow = process.hazardRows.find((r) => r.id === sourceRowId)
      const targetRow = process.hazardRows.find((r) => r.id === targetRowId)
      if (!sourceRow || !targetRow) return

      // Copy mitigation description
      targetRow.mitigation = {
        ...sourceRow.mitigation
      }

      // Copy risk after fields
      targetRow.riskAfter = {
        ...sourceRow.riskAfter
      }

      // Auto-calculate probability after and rank after
      targetRow.riskAfter.probabilityAfter = calculateResidualProbability(
        targetRow.riskAfter.estimate,
        targetRow.riskAfter.measureFeasibility
      )
      targetRow.riskAfter.scoreAfter = targetRow.riskAfter.severityAfter + targetRow.riskAfter.probabilityAfter
      targetRow.riskAfter.rankAfter = calculateRiskRank(targetRow.riskAfter.scoreAfter)

      targetRow.updatedAt = new Date()
      isDirty.value = true
    }

    const validate = (): boolean => {
      errors.value = {}

      if (hazardData.value.workProcesses.length === 0) {
        errors.value.workProcesses = '少なくとも1つの作業工程が必要です'
        return false
      }

      let hasValidRow = false
      for (const process of hazardData.value.workProcesses) {
        if (!process.processName) {
          errors.value[`process-${process.id}`] = '作業工程名を入力してください'
          return false
        }

        for (const row of process.hazardRows) {
          // Validate complete hazard row (per DD v3.0)
          // 低減値は負の値 (-20, -10, -5, -3) なので、measureFeasibility < 0 でチェック
          if (
            row.hazardSource.majorCategory &&
            row.hazardSource.mediumCategory &&
            row.hazardSource.minorCategory &&
            row.hazardSource.hazardDescription &&
            row.riskBefore.severity > 0 &&
            row.riskBefore.probability > 0 &&
            row.mitigation.description &&
            row.riskAfter.severityAfter > 0 &&
            row.riskAfter.measureFeasibility < 0 // 低減値は負の値
          ) {
            // Validate that scoreAfter <= scoreBefore (risk must be reduced)
            if (row.riskAfter.scoreAfter > row.riskBefore.score) {
              errors.value[`row-${row.id}`] =
                `リスク再評価の評価点(${row.riskAfter.scoreAfter})は、リスク評価の評価点(${row.riskBefore.score})以下である必要があります`
              return false
            }
            hasValidRow = true
          }
        }
      }

      if (!hasValidRow) {
        errors.value.hazardRows = '少なくとも1つの完全な危険源行が必要です'
        return false
      }

      return true
    }

    const handleSaveDraft = async () => {
      isSaving.value = true

      try {
        await new Promise((resolve) => setTimeout(resolve, 800))

        isDirty.value = false
        alert('一時保存しました')
      } catch (error) {
        console.error('Failed to save draft:', error)
        errors.value.general = '保存に失敗しました'
        alert('保存に失敗しました')
      } finally {
        isSaving.value = false
      }
      router.push({
        name: ROUTE_NAMES.UI_010
      })
    }

    const handleBack = () => {
      if (isDirty.value) {
        // Show confirmation dialog if there are unsaved changes
        showCancelDialog.value = true
      } else {
        // No unsaved changes, navigate directly to Step 1
        navigateToStep1()
      }
    }

    const navigateToStep1 = () => {
      router.push({
        name: ROUTE_NAMES.UI_012,
        query: {
          projectCode: hazardData.value.projectCode
        }
      })
    }

    const handleSaveDraftAndNavigate = async () => {
      // Close dialog first
      showCancelDialog.value = false
      await handleSaveDraft()
      // After saving, navigate back to Step 1
      navigateToStep1()
    }

    const handleDiscardAndNavigate = () => {
      // Close dialog first
      showCancelDialog.value = false
      // Discard changes and navigate to Step 1
      navigateToStep1()
    }

    const cancelCancelAction = () => {
      // Just close the dialog, stay on page
      showCancelDialog.value = false
    }

    const handleSubmit = () => {
      if (!validate()) {
        alert('入力内容を確認してください')
        return
      }

      router.push({
        name: ROUTE_NAMES.UI_017,
        query: {
          projectCode: hazardData.value.projectCode,
          raMode: hazardData.value.raMode
        }
      })
    }

    const handleGoToBasicInfo = () => {
      router.push({
        name: ROUTE_NAMES.UI_012,
        params: {
          projectCode: hazardData.value.projectCode
        }
      })
    }

    const handleGoToPrecondition = () => {
      router.push({
        name: ROUTE_NAMES.UI_015,
        query: {
          projectCode: hazardData.value.projectCode,
          raMode: hazardData.value.raMode
        }
      })
    }

    return {
      // State
      hazardData,
      isLoading,
      isSaving,
      isSubmitting,
      showHazardSelectionDialog,
      showMitigationSelectionDialog,
      selectedProcessId,
      selectedRowId,
      currentSelectionValue,
      errors,
      isDirty,
      showCancelDialog,

      // Computed
      stepIndicators,
      totalProcesses,
      totalHazardRows,

      // Actions
      initialize,
      loadHazardData,
      addWorkProcess,
      updateWorkProcess,
      clearWorkProcess,
      deleteWorkProcess,
      openHazardSelection,
      openMitigationSelection,
      confirmHazardSelection,
      confirmMitigationSelection,
      updateHazardRow,
      copyHazardRow,
      copyMitigationRow,
      validate,
      handleSaveDraft,
      handleBack,
      handleSaveDraftAndNavigate,
      handleDiscardAndNavigate,
      cancelCancelAction,
      handleSubmit,
      handleGoToBasicInfo,
      handleGoToPrecondition
    }
  })

export const useStep5Controller = createStep5ControllerStore()
export const createStep5ControllerWithDeps = createStep5ControllerStore
