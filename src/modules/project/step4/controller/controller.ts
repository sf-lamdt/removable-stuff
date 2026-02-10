/**
 * UI-015: Step 4 - RA Precondition Table (リスクアセスメント(2) - 前提条件表)
 * Pinia controller - Updated to match FR7 specification
 */

import { defineStore } from 'pinia'
import { ref, computed, type Ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import type { PreconditionRow, PreconditionData, PreconditionSection } from '../entities/entities'
import {
  STEP4_INDICATORS,
  MOCK_PRECONDITION_ROWS,
  generateId,
  getSectionConfig,
  generateAllFixedRows,
  SECTION_ORDER
} from '../consts/step4.constants'
import { getVisitedSteps, markStepAsVisited } from '../../helpers/visited-steps'

interface Step4Controller {
  // State
  preconditionData: Ref<PreconditionData>
  isLoading: Ref<boolean>
  isSaving: Ref<boolean>
  isImporting: Ref<boolean>
  showImportDialog: Ref<boolean>
  importPreviewData: Ref<PreconditionRow[]>
  errors: Ref<Record<string, string>>
  isDirty: Ref<boolean>
  showCancelDialog: Ref<boolean>
  activeSectionForAddRow: Ref<PreconditionSection | null>

  // Computed
  stepIndicators: Ref<any[]>
  totalRows: Ref<number>

  // Actions
  initialize: (projectCode: string, raMode: string) => Promise<void>
  loadPreconditionData: (projectCode: string) => Promise<void>
  addRow: (section: PreconditionSection, subcategory?: string) => void
  updateRow: (id: string, notes: string) => void
  deleteRow: (id: string) => void
  downloadTemplate: () => void
  handleFileUpload: (file: File) => Promise<void>
  confirmImport: () => void
  cancelImport: () => void
  handleCheck: () => void
  handleSaveDraft: () => Promise<void>
  handleBack: () => void
  handleSaveDraftAndNavigate: () => Promise<void>
  handleDiscardAndNavigate: () => void
  cancelCancelAction: () => void
  handleNext: () => void
  handleGoToBasicInfo: () => void
}

interface Step4ControllerDeps {
  // For future repository injection
}

const createStep4ControllerStore = (deps: Step4ControllerDeps = {}) =>
  defineStore('step4Controller', (): Step4Controller => {
    const router = useRouter()
    const route = useRoute()

    // State
    const preconditionData = ref<PreconditionData>({
      projectCode: '',
      raMode: '',
      header: {
        managementNumber: '',
        projectName: '',
        workLocation: '',
        workLocationPillar: '',
        projectPeriod: '',
        creationDate: '',
        vendorName: '明治電機工業株式会社',
        constructor: '',
        safetyManager: '',
        workSupervisor: '',
        constructionManager: ''
      },
      rows: []
    })

    const isLoading = ref(false)
    const isSaving = ref(false)
    const isImporting = ref(false)
    const showImportDialog = ref(false)
    const importPreviewData = ref<PreconditionRow[]>([])
    const errors = ref<Record<string, string>>({})
    const isDirty = ref(false)
    const showCancelDialog = ref(false)
    const activeSectionForAddRow = ref<PreconditionSection | null>(null)

    // Computed
    const stepIndicators = computed(() => {
      const indicators = [...STEP4_INDICATORS]
      const projectCode = route.query.projectCode as string | undefined
      const currentStep = 4

      // Get visited steps for this project
      const visitedSteps = projectCode ? getVisitedSteps(projectCode) : []

      console.log('[Step4] Computing step indicators:', {
        projectCode,
        currentStep,
        visitedSteps,
        initialIndicators: indicators.map((s) => ({
          step: s.step,
          isCompleted: s.isCompleted,
          isAccessible: s.isAccessible
        }))
      })

      // If projectCode exists, allow navigation to:
      // 1. Completed steps (always accessible)
      // 2. Steps <= currentStep (current or previous steps)
      // 3. Visited steps (steps that have been accessed before)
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
          console.log(`[Step4] Step ${indicator.step}:`, {
            isCompleted: indicator.isCompleted,
            step: indicator.step,
            currentStep,
            isVisited,
            shouldBeAccessible,
            finalIsAccessible: indicators[index]!.isAccessible
          })
        })
      }

      console.log(
        '[Step4] Final step indicators:',
        indicators.map((s) => ({
          step: s.step,
          isCompleted: s.isCompleted,
          isAccessible: s.isAccessible
        }))
      )

      return indicators
    })

    const totalRows = computed(() => preconditionData.value.rows.length)

    // Actions
    const initialize = async (projectCode: string, raMode: string) => {
      isLoading.value = true
      errors.value = {}

      try {
        preconditionData.value.projectCode = projectCode
        preconditionData.value.raMode = raMode
        await loadPreconditionData(projectCode)
        isDirty.value = false

        // Mark current step as visited
        markStepAsVisited(projectCode, 4)
      } catch (error) {
        console.error('Failed to initialize Step 4:', error)
        errors.value.general = '初期化に失敗しました'
      } finally {
        isLoading.value = false
      }
    }

    const loadPreconditionData = async (projectCode: string) => {
      // In real app, load from API
      // const data = await projectRepository.getPreconditions(projectCode)

      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock header data (auto-filled from Step 1)
      const today = new Date()
      const formattedDate = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`

      preconditionData.value.header = {
        managementNumber: projectCode,
        projectName: 'A電気工事',
        workLocation: 'TEST TEST',
        workLocationPillar: 'A-1',
        projectPeriod: '2025/12/1～2025/12/31',
        creationDate: formattedDate,
        vendorName: '明治電機工業株式会社',
        constructor: 'パナソニック中部支店',
        safetyManager: '高橋 純也',
        workSupervisor: '高橋 純也',
        constructionManager: '高橋 純也'
      }

      // Generate fixed rows (29 total) - merge with existing data if any
      const existingRows = MOCK_PRECONDITION_ROWS.filter((r) => r.notes.trim() !== '')
      preconditionData.value.rows = generateAllFixedRows(existingRows).map((row) => ({
        ...row,
        createdAt: row.createdAt || new Date(),
        updatedAt: row.updatedAt || new Date()
      }))
    }

    const addRow = (section: PreconditionSection, subcategory?: string) => {
      // Note: This method is deprecated for fixed row structure
      // Rows are now fixed and generated in initialize
      console.warn('addRow is deprecated - using fixed row structure')
      isDirty.value = true
      activeSectionForAddRow.value = section
    }

    const updateRow = (id: string, notes: string) => {
      const index = preconditionData.value.rows.findIndex((row) => row.id === id)
      if (index !== -1) {
        preconditionData.value.rows[index] = {
          ...preconditionData.value.rows[index]!,
          notes,
          updatedAt: new Date()
        }
        isDirty.value = true
      }
    }

    const deleteRow = (id: string) => {
      const index = preconditionData.value.rows.findIndex((row) => row.id === id)
      if (index !== -1) {
        preconditionData.value.rows.splice(index, 1)
        isDirty.value = true
      }
    }

    const downloadTemplate = () => {
      // In real app, generate and download Excel template
      console.log('Downloading Excel template...')
      alert('テンプレートをダウンロードします（実装予定）')

      // Mock: Create CSV template
      const headers = 'セクション,サブカテゴリ,注意事項等\n'
      const example =
        '①作業内容,a.準備作業,作業区画の明示、立入禁止措置\n' +
        '①作業内容,b.本作業,アンカーボルトの取付、鉄骨組立\n' +
        '②取扱う物(材料),,水性塗料、溶剤、仮囲い材\n'
      const blob = new Blob([headers + example], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'RA前提条件テンプレート.csv'
      link.click()
    }

    const handleFileUpload = async (file: File) => {
      isImporting.value = true
      errors.value = {}

      try {
        // In real app, parse Excel file and validate
        console.log('Importing file:', file.name)

        // Simulate file parsing
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock imported data (must match fixed row structure)
        importPreviewData.value = [
          {
            id: generateId(),
            section: 'WORK_CONTENT',
            subcategory: 'preparation',
            rowIndex: 0,
            notes: 'Excel読み込みサンプル - 準備作業',
            example: '作業区画 設備養生',
            required: true
          },
          {
            id: generateId(),
            section: 'MATERIALS',
            rowIndex: 0,
            notes: 'Excel読み込みサンプル - 材料',
            example: '水性塗料18L 10缶 プライマー',
            required: true
          }
        ]

        showImportDialog.value = true
      } catch (error) {
        console.error('Failed to import file:', error)
        errors.value.import = 'ファイルの読み込みに失敗しました'
        alert('ファイルの読み込みに失敗しました')
      } finally {
        isImporting.value = false
      }
    }

    const confirmImport = () => {
      // Add imported rows to current data
      const importCount = importPreviewData.value.length
      preconditionData.value.rows.push(...importPreviewData.value)
      isDirty.value = true
      showImportDialog.value = false
      importPreviewData.value = []
      alert(`${importCount}件のデータをインポートしました`)
    }

    const cancelImport = () => {
      showImportDialog.value = false
      importPreviewData.value = []
    }

    const handleCheck = () => {
      errors.value = {}
      const validationErrors: string[] = []

      // Validate required rows (first row of each section/subcategory)
      SECTION_ORDER.forEach((section) => {
        const config = getSectionConfig(section)

        if (config.subcategories) {
          config.subcategories.forEach((subcat) => {
            if (subcat.required) {
              const requiredRow = preconditionData.value.rows.find(
                (r) => r.section === section && r.subcategory === subcat.key && r.rowIndex === 0
              )
              if (!requiredRow || !requiredRow.notes.trim()) {
                validationErrors.push(`${config.title} - ${subcat.label}の最初の行は必須です`)
              }
            }
          })
        } else {
          if (config.required) {
            const requiredRow = preconditionData.value.rows.find(
              (r) => r.section === section && !r.subcategory && r.rowIndex === 0
            )
            if (!requiredRow || !requiredRow.notes.trim()) {
              validationErrors.push(`${config.title}の最初の行は必須です`)
            }
          }
        }
      })

      if (validationErrors.length > 0) {
        errors.value.general = validationErrors.join('\n')
        alert('入力エラー:\n' + validationErrors.join('\n'))
      } else {
        alert('チェック完了: すべての必須項目が入力されています')
      }
    }

    const handleSaveDraft = async () => {
      isSaving.value = true

      try {
        // In real app, save to API
        // await projectRepository.savePreconditions(preconditionData.value)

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
          projectCode: preconditionData.value.projectCode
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

    const handleNext = () => {
      // Navigate to Step 5
      router.push({
        name: ROUTE_NAMES.UI_016_STEP5,
        query: {
          projectCode: preconditionData.value.projectCode,
          raMode: preconditionData.value.raMode
        }
      })
    }

    const handleGoToBasicInfo = () => {
      // Navigate back to Step 1
      router.push({
        name: ROUTE_NAMES.UI_012,
        params: {
          projectCode: preconditionData.value.projectCode
        }
      })
    }

    return {
      // State
      preconditionData,
      isLoading,
      isSaving,
      isImporting,
      showImportDialog,
      importPreviewData,
      errors,
      isDirty,
      showCancelDialog,
      activeSectionForAddRow,

      // Computed
      stepIndicators,
      totalRows,

      // Actions
      initialize,
      loadPreconditionData,
      addRow,
      updateRow,
      deleteRow,
      downloadTemplate,
      handleFileUpload,
      confirmImport,
      cancelImport,
      handleCheck,
      handleSaveDraft,
      handleBack,
      handleSaveDraftAndNavigate,
      handleDiscardAndNavigate,
      cancelCancelAction,
      handleNext,
      handleGoToBasicInfo
    }
  })

export const useStep4Controller = createStep4ControllerStore()
export const createStep4ControllerWithDeps = createStep4ControllerStore
