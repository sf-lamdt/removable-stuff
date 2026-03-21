/**
 * UI-080: Koji Kanban Template Management (FR17, FR43)
 * Controller - v6.1 Complete Redesign
 */
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type {
  ReportType,
  ReportSheetConfig,
  KojiKanbanFile,
  UploadHistory
} from '../entities/entities'
import {
  REPORT_TYPES,
  MOCK_CURRENT_FILE,
  MOCK_REPORT_CONFIGS,
  MOCK_UPLOAD_HISTORY
} from '../consts/signboard.constants'

export const useProjectSignboardController = () => {
  const router = useRouter()

  // --- Navigation ---
  const goBack = () => goBackHelper(router, ROUTE_NAMES.UI_040)

  // --- State: Current File (D.20 - v3.2: renamed from D.22) ---
  const currentFile = ref<KojiKanbanFile>(MOCK_CURRENT_FILE)

  // --- State: Upload History ---
  const uploadHistory = ref<UploadHistory[]>(MOCK_UPLOAD_HISTORY)

  // --- State: Report Sheet Configs (D.21 - v3.2: renamed from D.23) ---
  const reportConfigs = ref<Record<ReportType, ReportSheetConfig[]>>(MOCK_REPORT_CONFIGS)

  // --- State: Active Tab ---
  const activeTab = ref<ReportType>('EMERGENCY_CONTACT')

  // Computed: Current tab's configs
  const currentTabConfigs = computed(() => {
    return reportConfigs.value[activeTab.value] || []
  })

  // Computed: Available sheets from current file
  const availableSheets = computed(() => {
    // Exclude Data_Sheet from selection (it's fixed)
    return currentFile.value.sheet_list.filter((sheet) => sheet !== 'Data_Sheet')
  })

  // --- Actions: File Management ---
  const showUploadDialog = ref(false)
  const uploadFile = ref<File[] | null>(null)
  const uploadError = ref('')
  const isUploading = ref(false)

  const openUploadDialog = () => {
    uploadFile.value = null
    uploadError.value = ''
    showUploadDialog.value = true
  }

  const validateUploadFile = (v: any) => {
    uploadError.value = ''
    const f = Array.isArray(v) ? v[0] : v
    if (!f) return

    const okExt = /\.(xlsx|xls)$/i.test(f.name)
    const okSize = f.size <= 15 * 1024 * 1024

    if (!okExt) {
      uploadError.value = 'Excelファイル（.xlsx/.xls）を選択してください。'
    } else if (!okSize) {
      uploadError.value = 'ファイルサイズは15MB以下にしてください。'
    }
  }

  const canUpload = computed(() => {
    const f = Array.isArray(uploadFile.value) ? uploadFile.value[0] : uploadFile.value
    return !!f && !uploadError.value && !isUploading.value
  })

  const handleFileUpload = async () => {
    const f = Array.isArray(uploadFile.value) ? uploadFile.value[0] : uploadFile.value
    if (!f || !canUpload.value) return

    isUploading.value = true
    uploadError.value = ''

    try {
      // Simulate API call to extract sheet list
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock: Extract sheet list (in real app, use XLSX library to read file)
      const mockSheetList = [
        'Data_Sheet',
        '緊急連絡表_DENSO',
        '連絡網_DENSO',
        '緊急連絡表_TOYOTA',
        '連絡網_TOYOTA',
        '緊急連絡表_標準',
        '作業者名簿_標準',
        '資格一覧_標準',
        '作業者名簿_TOYOTA',
        '資格一覧_TOYOTA',
        '作業者名簿_DENSO',
        '作業指示書_LO',
        'KYM_5段階',
        'KYM_標準',
        '帳票_DENSO_A',
        '帳票_DENSO_B',
        '帳票_DENSO_C',
        '帳票_TOYOTA_A',
        '帳票_TOYOTA_B',
        '帳票_AISIN',
        '帳票_標準'
      ]

      // Validate Data_Sheet exists
      if (!mockSheetList.includes('Data_Sheet')) {
        uploadError.value = 'ファイルに「Data_Sheet」が含まれていません。必須シートです。'
        isUploading.value = false
        return
      }

      // Check for missing sheets in existing configs
      const allConfigSheets = Object.values(reportConfigs.value)
        .flat()
        .flatMap((config) => config.sheets)
      const missingSheets = allConfigSheets.filter((sheet) => !mockSheetList.includes(sheet))

      if (missingSheets.length > 0) {
        // Show warning but allow upload
        toast(`警告: 既存の設定で参照されているシートが見つかりません: ${missingSheets.join(', ')}`)
      }

      // Update current file
      const now = new Date()
      const newFile: KojiKanbanFile = {
        id: `file-${Date.now()}`,
        filename: f.name,
        file_path: `/files/${f.name}`,
        sheet_list: mockSheetList,
        uploaded_by: '現在のユーザー', // In real app, get from auth
        uploaded_at: now.toISOString(),
        is_active: true
      }

      // Deactivate old file
      currentFile.value.is_active = false

      // Add to history
      const historyEntry: UploadHistory = {
        id: `history-${Date.now()}`,
        filename: f.name,
        uploaded_by: newFile.uploaded_by,
        uploaded_at: newFile.uploaded_at,
        file_path: newFile.file_path,
        sheet_count: mockSheetList.length
      }
      uploadHistory.value = [historyEntry, ...uploadHistory.value]

      // Set new file as active
      currentFile.value = newFile

      showUploadDialog.value = false
      toast('ファイルをアップロードしました。')
    } catch (error) {
      console.error('Upload error:', error)
      uploadError.value = 'ファイルのアップロードに失敗しました。'
    } finally {
      isUploading.value = false
    }
  }

  const downloadCurrentFile = () => {
    // In real app, download from server
    toast(`ファイル「${currentFile.value.filename}」をダウンロードしました。`)
  }

  const downloadHistoryFile = (history: UploadHistory) => {
    // In real app, download from server
    toast(`ファイル「${history.filename}」をダウンロードしました。`)
  }

  // --- Actions: Report Sheet Config Management ---
  const showEditOptionDialog = ref(false)
  const editingConfig = ref<ReportSheetConfig | null>(null)
  const isEditMode = ref(false)
  const optionForm = ref({
    option_name: '',
    sheets: [] as string[]
  })

  const openAddOption = () => {
    isEditMode.value = false
    editingConfig.value = null
    optionForm.value = {
      option_name: '',
      sheets: []
    }
    showEditOptionDialog.value = true
  }

  const openEditOption = (config: ReportSheetConfig) => {
    isEditMode.value = true
    editingConfig.value = config
    optionForm.value = {
      option_name: config.option_name,
      sheets: [...config.sheets]
    }
    showEditOptionDialog.value = true
  }

  const canSaveOption = computed(() => {
    return (
      !!optionForm.value.option_name.trim() &&
      optionForm.value.sheets.length > 0 &&
      !isSavingOption.value
    )
  })

  const isSavingOption = ref(false)

  const saveOption = () => {
    if (!canSaveOption.value) return

    isSavingOption.value = true

    try {
      if (isEditMode.value && editingConfig.value) {
        // Update existing config
        const configs = reportConfigs.value[activeTab.value]
        const index = configs.findIndex((c) => c.id === editingConfig.value!.id)
        if (index >= 0) {
          const existingConfig = configs[index]!
          configs[index] = {
            id: existingConfig.id,
            report_type: existingConfig.report_type,
            option_name: optionForm.value.option_name.trim(),
            sheets: [...optionForm.value.sheets],
            is_active: existingConfig.is_active,
            display_order: existingConfig.display_order
          }
        }
        toast('オプションを更新しました。')
      } else {
        // Create new config
        const newConfig: ReportSheetConfig = {
          id: `config-${Date.now()}`,
          report_type: activeTab.value,
          option_name: optionForm.value.option_name.trim(),
          sheets: [...optionForm.value.sheets],
          is_active: true,
          display_order: reportConfigs.value[activeTab.value].length + 1
        }
        reportConfigs.value[activeTab.value] = [...reportConfigs.value[activeTab.value], newConfig]
        toast('オプションを追加しました。')
      }

      showEditOptionDialog.value = false
    } catch (error) {
      console.error('Save option error:', error)
      toast('保存に失敗しました。')
    } finally {
      isSavingOption.value = false
    }
  }

  const showDeleteDialog = ref(false)
  const deletingConfig = ref<ReportSheetConfig | null>(null)

  const askDeleteOption = (config: ReportSheetConfig) => {
    deletingConfig.value = config
    showDeleteDialog.value = true
  }

  const confirmDeleteOption = () => {
    if (!deletingConfig.value) return

    const configs = reportConfigs.value[activeTab.value]
    const index = configs.findIndex((c) => c.id === deletingConfig.value!.id)
    if (index >= 0) {
      // Soft delete: set is_active to false
      const existingConfig = configs[index]!
      configs[index] = {
        id: existingConfig.id,
        report_type: existingConfig.report_type,
        option_name: existingConfig.option_name,
        sheets: [...existingConfig.sheets],
        is_active: false,
        display_order: existingConfig.display_order
      }
      toast('オプションを削除しました。')
    }

    showDeleteDialog.value = false
    deletingConfig.value = null
  }

  // --- UI Helpers: Snackbar ---
  const snackbar = ref(false)
  const snackText = ref('')
  const toast = (msg: string) => {
    snackText.value = msg
    snackbar.value = true
  }

  // Format date for display
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return {
    // Navigation
    goBack,

    // Current File State
    currentFile,
    availableSheets,
    formatDate,

    // Upload State
    showUploadDialog,
    uploadFile,
    uploadError,
    isUploading,
    canUpload,
    openUploadDialog,
    validateUploadFile,
    handleFileUpload,
    downloadCurrentFile,

    // Upload History
    uploadHistory,
    downloadHistoryFile,

    // Report Config State
    activeTab,
    reportConfigs,
    currentTabConfigs,
    REPORT_TYPES,

    // Edit Option State
    showEditOptionDialog,
    editingConfig,
    isEditMode,
    optionForm,
    canSaveOption,
    isSavingOption,
    openAddOption,
    openEditOption,
    saveOption,

    // Delete Option State
    showDeleteDialog,
    deletingConfig,
    askDeleteOption,
    confirmDeleteOption,

    // Snackbar
    snackbar,
    snackText
  }
}
