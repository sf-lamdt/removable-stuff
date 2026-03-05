import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

import type { ImportType, PreviewRow, ImportSummary } from '../entities/entities'
import { importTypeOptions, previewHeaders } from '../consts/excelImport.constants'

export const useExcelImportController = () => {
  const router = useRouter()

  // --- Helper: Get current user roles ---
  const getCurrentUserRoles = (): string[] => {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER)
    if (!userStr) return []

    try {
      const user = JSON.parse(userStr) as User
      return user.roles || []
    } catch {
      return []
    }
  }

  // --- State ---
  const importType = ref<ImportType | null>(null)
  const file = ref<File | null>(null)
  const fileError = ref<string | null>(null)

  const isValidating = ref(false)
  const validated = ref(false)

  const previewRows = ref<PreviewRow[]>([])
  const summary = ref<ImportSummary>({ added: 0, updated: 0, errors: 0 })

  const confirmDialog = ref(false)
  const importResult = ref<string | null>(null)

  // --- Computed ---
  const canImport = computed(() => {
    return validated.value && summary.value.errors === 0 && !!importType.value && !!file.value
  })

  // Filter import type options based on user roles
  const filteredImportTypeOptions = computed(() => {
    const userRoles = getCurrentUserRoles()
    if (userRoles.length === 0) return []

    return importTypeOptions.filter((option) => {
      // Check if user has at least one role that matches the option's allowed roles
      return option.role.some((role) => userRoles.includes(role))
    })
  })

  // --- Methods ---
  const resetAll = () => {
    file.value = null
    fileError.value = null
    validated.value = false
    previewRows.value = []
    summary.value = { added: 0, updated: 0, errors: 0 }
    importResult.value = null
  }

  const onSelectFile = () => {
    // Vuetify v-file-input returns File | File[] | null
    // You might want to handle array if multiple=true, here assume single
    // In template: @update:modelValue="onSelectFile"
    // Usually v-model handles it, but this callback is for resetting state
    fileError.value = null
    validated.value = false
    previewRows.value = []
    summary.value = { added: 0, updated: 0, errors: 0 }
    importResult.value = null
  }

  const downloadTemplate = () => {
    alert(`テンプレートDL（仮）: ${importType.value}`)
  }

  const goBack = () => {
    goBackHelper(router, ROUTE_NAMES.UI_060)
  }

  const validateFile = async () => {
    fileError.value = null
    importResult.value = null

    if (!importType.value) {
      fileError.value = 'インポート種別を選択してください。'
      return
    }
    if (!file.value) {
      // In case v-file-input returns array
      const f = Array.isArray(file.value) ? file.value[0] : file.value
      if (!f) {
        fileError.value = 'ファイルを選択してください。'
        return
      }
    }

    // Safe get file
    const f = Array.isArray(file.value) ? file.value[0] : file.value
    if (!f) return

    const name = f.name.toLowerCase()
    const isExcel = name.endsWith('.xlsx') || name.endsWith('.xls')
    if (!isExcel) {
      fileError.value = 'Excel形式（.xlsx / .xls）のみ対応です。'
      return
    }

    const maxBytes = 15 * 1024 * 1024
    if (f.size > maxBytes) {
      fileError.value = 'ファイルサイズは最大15MBです。'
      return
    }

    isValidating.value = true
    validated.value = false

    // mock validate delay
    await new Promise((r) => setTimeout(r, 700))

    // mock preview rows based on type
    const mock: PreviewRow[] =
      importType.value === 'RA_MASTER'
        ? [
            { rowNo: 2, field: '危険源コード', value: 'HZ-001', result: 'OK', message: '' },
            { rowNo: 3, field: '危険源名', value: '', result: 'NG', message: '必須項目が空です' },
            { rowNo: 4, field: 'カテゴリ', value: '高所作業', result: 'OK', message: '' }
          ]
        : [
            { rowNo: 2, field: '工事コード', value: '25-00001', result: 'OK', message: '' },
            { rowNo: 3, field: '設備名', value: 'フォークリフト', result: 'OK', message: '' },
            { rowNo: 4, field: '資格', value: '', result: 'NG', message: '必須項目が空です' }
          ]

    previewRows.value = mock
    const errors = mock.filter((x) => x.result === 'NG').length
    summary.value = { added: 8, updated: 2, errors }

    validated.value = true
    isValidating.value = false
  }

  const exportErrorCsv = () => {
    alert('エラーCSV出力（仮）')
  }

  const openConfirm = () => {
    confirmDialog.value = true
  }

  const doImport = async () => {
    confirmDialog.value = false

    // mock import delay
    await new Promise((r) => setTimeout(r, 500))

    importResult.value = `インポート完了：追加 ${summary.value.added} / 更新 ${summary.value.updated} / エラー ${summary.value.errors}`
  }

  return {
    // State
    importType,
    file,
    fileError,
    isValidating,
    validated,
    previewRows,
    summary,
    confirmDialog,
    importResult,

    // Constants (Options)
    importTypeOptions: filteredImportTypeOptions,
    previewHeaders: previewHeaders,

    // Computed
    canImport,

    // Methods
    resetAll,
    onSelectFile,
    downloadTemplate,
    goBack,
    validateFile,
    exportErrorCsv,
    openConfirm,
    doImport
  }
}
