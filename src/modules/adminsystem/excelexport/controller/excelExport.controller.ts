import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import { STORAGE_KEYS } from '@/common/const/constants'
import type { User } from '@/common/entities/user.entities'

import type { ExportFilters, ExportType } from '../entities/excelExport.entities'
import {
  exportTypeOptions,
  filtersByType,
  signboardTemplateOptions
} from '../consts/excelExport.constants'

export const useExcelExportController = () => {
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
  const exportType = ref<ExportType | null>(null)
  const filters = ref<ExportFilters>({})
  const signboardTemplate = ref<string | null>(null)

  const validationError = ref<string | null>(null)
  const exportResult = ref<string | null>(null)

  // --- Computed ---
  const activeFilters = computed(() => {
    if (!exportType.value) return []
    return filtersByType[exportType.value]
  })

  const prettyFilters = computed(() => JSON.stringify(filters.value, null, 2))

  const canExport = computed(() => {
    if (!exportType.value) return false
    if (exportType.value === 'SIGNBOARD' && !signboardTemplate.value) return false

    const req = activeFilters.value.filter((f) => f.required)
    return req.every((f) => {
      const v = filters.value[f.key]
      return v !== undefined && v !== null && String(v).trim() !== ''
    })
  })

  // Filter export type options based on user roles
  const filteredExportTypeOptions = computed(() => {
    const userRoles = getCurrentUserRoles()
    if (userRoles.length === 0) return []

    return exportTypeOptions.filter((option) => {
      // Check if user has at least one role that matches the option's allowed roles
      return option.role.some((role) => userRoles.includes(role))
    })
  })

  // --- Methods ---
  const onChangeType = () => {
    filters.value = {}
    signboardTemplate.value = null
    validationError.value = null
    exportResult.value = null
  }

  const labelWithRequired = (label: string, required?: boolean) =>
    required ? `${label}（必須）` : label

  const validate = () => {
    validationError.value = null
    exportResult.value = null

    if (!exportType.value) {
      validationError.value = '出力種別を選択してください。'
      return false
    }

    const req = activeFilters.value.filter((f) => f.required)
    for (const f of req) {
      const v = filters.value[f.key]
      if (v === undefined || v === null || String(v).trim() === '') {
        validationError.value = `必須項目が未入力です：${f.label}`
        return false
      }
    }

    if (exportType.value === 'SIGNBOARD' && !signboardTemplate.value) {
      validationError.value = '看板テンプレートを選択してください。'
      return false
    }

    return true
  }

  const resetFilters = () => {
    filters.value = {}
    validationError.value = null
    exportResult.value = null
  }

  const resetAll = () => {
    exportType.value = null
    filters.value = {}
    signboardTemplate.value = null
    validationError.value = null
    exportResult.value = null
  }

  const downloadTemplateMock = () => {
    alert('テンプレートDL（仮）')
  }

  const goBack = () => {
    goBackHelper(router, ROUTE_NAMES.DASHBOARD)
  }

  // Helper internal
  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const doExport = async () => {
    if (!validate()) return

    // Mock export logic
    const lines = [
      `type,${exportType.value}`,
      `template,${signboardTemplate.value ?? ''}`,
      `filters,${JSON.stringify(filters.value)}`
    ]
    const csv = lines.join('\n')
    downloadBlob(
      new Blob([csv], { type: 'text/csv;charset=utf-8' }),
      `export_${exportType.value}.csv`
    )
    exportResult.value = '出力完了（仮）: CSVをダウンロードしました。'
  }

  return {
    // State
    exportType,
    filters,
    signboardTemplate,
    validationError,
    exportResult,

    // Constants (Options)
    exportTypeOptions: filteredExportTypeOptions,
    signboardTemplateOptions: signboardTemplateOptions,

    // Computed
    activeFilters,
    prettyFilters,
    canExport,

    // Methods
    onChangeType,
    labelWithRequired,
    validate,
    resetFilters,
    resetAll,
    downloadTemplateMock,
    goBack,
    doExport
  }
}
