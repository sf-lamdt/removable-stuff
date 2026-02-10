import { computed, ref } from 'vue'
import {
  DEFAULT_SYSTEM_SETTINGS,
  EXTENSION_OPTIONS,
  MASTER_SYNC_MODE_OPTIONS,
  STORAGE_KEY_SYSTEM_SETTINGS,
  TIME_OPTIONS
} from '../consts/systemSettings.constants'
import type { SystemSettings } from '../entities/systemSettings.entities'

export const useSystemSettingsController = () => {
  // --- Helpers ---
  const deepClone = function <T>(v: T): T {
    return JSON.parse(JSON.stringify(v))
  }

  const normalizeSettings = (input: any): SystemSettings => {
    const base = deepClone(DEFAULT_SYSTEM_SETTINGS)
    const merged: any = { ...base, ...(input ?? {}) }

    merged.laborInsuranceRates = {
      ...base.laborInsuranceRates,
      ...(input?.laborInsuranceRates ?? {})
    }

    merged.allowedFileTypes = Array.isArray(merged.allowedFileTypes)
      ? merged.allowedFileTypes
      : base.allowedFileTypes

    merged.safetyOfficerMailList = Array.isArray(merged.safetyOfficerMailList)
      ? merged.safetyOfficerMailList
      : base.safetyOfficerMailList

    merged.generalAffairsMailList = Array.isArray(merged.generalAffairsMailList)
      ? merged.generalAffairsMailList
      : base.generalAffairsMailList

    return merged as SystemSettings
  }

  const loadStored = (): SystemSettings => {
    const raw = localStorage.getItem(STORAGE_KEY_SYSTEM_SETTINGS)
    if (!raw) return deepClone(DEFAULT_SYSTEM_SETTINGS)
    try {
      const parsed = JSON.parse(raw)
      return normalizeSettings(parsed)
    } catch {
      return deepClone(DEFAULT_SYSTEM_SETTINGS)
    }
  }

  // --- State ---
  const stored = ref<SystemSettings>(loadStored())
  const draft = ref<SystemSettings>(deepClone(stored.value))

  const formRef = ref<any>(null)
  const confirmDialog = ref(false)
  const saveMessage = ref<string | null>(null)

  // --- Computed ---
  const isDirty = computed(() => JSON.stringify(draft.value) !== JSON.stringify(stored.value))

  const smtpColor = computed(() => {
    const s = draft.value.smtpStatus
    if (s === 'CONNECTED') return 'success'
    if (s === 'DISCONNECTED') return 'error'
    return 'warning'
  })

  // --- Validation Rules ---
  const rules = {
    maxUploadSize: [
      (v: any) => (v !== null && v !== undefined && v !== '') || '必須です',
      (v: any) => Number(v) >= 1 || '最小 1MB',
      (v: any) => Number(v) <= 50 || '最大 50MB'
    ],
    autoCompressionThreshold: [
      (v: any) => (v !== null && v !== undefined && v !== '') || '必須です',
      (v: any) => Number(v) >= 5 || '最小 5MB',
      (v: any) => Number(v) <= 20 || '最大 20MB'
    ],
    fileTypes: [
      (arr: any) =>
        (Array.isArray(arr) && arr.length > 0) || 'ファイルタイプを1つ以上選択してください'
    ],
    email: [
      (v: any) => !!v || '必須です',
      (v: any) => /.+@.+\..+/.test(String(v)) || 'メール形式が正しくありません'
    ],
    smtpPort: [
      (v: any) => (v !== null && v !== undefined && v !== '') || '必須です',
      (v: any) => Number(v) >= 1 || '最小 1',
      (v: any) => Number(v) <= 65535 || '最大 65535'
    ],
    laborRate: [
      (v: any) => (v !== null && v !== undefined && v !== '') || '必須です',
      (v: any) => Number(v) >= 0 || '最小 0%',
      (v: any) => Number(v) <= 100 || '最大 100%'
    ]
  }

  // --- Methods ---
  const openConfirm = async () => {
    saveMessage.value = null

    const result = await formRef.value?.validate?.()
    if (result === false) return
    if (result?.valid === false) return

    confirmDialog.value = true
  }

  const save = async () => {
    confirmDialog.value = false
    localStorage.setItem(STORAGE_KEY_SYSTEM_SETTINGS, JSON.stringify(draft.value))

    stored.value = deepClone(draft.value)
    draft.value = deepClone(stored.value)

    saveMessage.value = '保存しました。設定は即時反映されます。'
  }

  const resetToStored = () => {
    draft.value = deepClone(stored.value)
    saveMessage.value = null
  }

  const mockTestSmtp = () => {
    draft.value.smtpStatus = draft.value.smtpStatus === 'CONNECTED' ? 'DISCONNECTED' : 'CONNECTED'
  }

  const mockSyncNow = async () => {
    draft.value.lastSyncAt = new Date().toISOString()
    draft.value.lastSyncStatus = '成功'
  }

  const testEmail = () => {
    // In real app, send test email
    saveMessage.value = 'テストメールを送信しました。'
    setTimeout(() => {
      saveMessage.value = null
    }, 3000)
  }

  const viewRateHistory = () => {
    // In real app, navigate to rate history page
    console.log('View rate history')
  }

  return {
    // State
    draft,
    formRef,
    confirmDialog,
    saveMessage,

    // Constants (Options)
    EXTENSION_OPTIONS,
    MASTER_SYNC_MODE_OPTIONS,
    TIME_OPTIONS,

    // Computed
    isDirty,
    smtpColor,
    rules,

    // Methods
    openConfirm,
    save,
    resetToStored,
    mockTestSmtp,
    mockSyncNow,
    testEmail,
    viewRateHistory
  }
}
