import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'

import type {
  BackupHistoryRow,
  BackupStatus,
  LastBackupInfo,
  NextBackupInfo
} from '../entities/backupRecovery.entities'
import { backupHistoryHeaders, mockBackupHistory } from '../consts/backupRecovery.constants'

export const useBackupRecoveryController = () => {
  const router = useRouter()

  // --- State ---
  const loadingHistory = ref(false)
  const history = ref<BackupHistoryRow[]>([...mockBackupHistory])
  const nextBackup = ref<NextBackupInfo>({
    date: '2025/12/26 02:00',
    ruleText: '毎日 02:00'
  })

  // Backup Confirm State
  const backupConfirmOpen = ref(false)
  const isBackingUp = ref(false)

  // Restore Confirm State
  const restoreConfirmOpen = ref(false)
  const selectedRow = ref<BackupHistoryRow | null>(null)
  const restoreReason = ref('')
  const restoreReasonTouched = ref(false)
  const isRestoring = ref(false)

  // Feedback
  const resultMessage = ref<string | null>(null)

  // --- Computed ---
  const lastBackup = computed<LastBackupInfo>(() => {
    const latest = history.value[0]
    return {
      date: latest?.createdAt ?? '-',
      sizeMB: latest?.sizeMB ?? 0,
      status: latest?.status ?? 'SUCCESS'
    }
  })

  const restoreReasonValid = computed(() => {
    return restoreReason.value.trim().length > 0
  })

  // --- Methods ---
  const rowOf = (item: any): BackupHistoryRow => {
    return (item?.raw ?? item) as BackupHistoryRow
  }

  const goBack = () => {
    goBackHelper(router, ROUTE_NAMES.UI_056)
  }

  const openBackupConfirm = () => {
    backupConfirmOpen.value = true
  }

  const doBackup = async () => {
    backupConfirmOpen.value = false
    resultMessage.value = null
    isBackingUp.value = true

    const now = new Date()
    const pad = (n: number) => String(n).padStart(2, '0')
    const createdAt = `${now.getFullYear()}/${pad(now.getMonth() + 1)}/${pad(now.getDate())} ${pad(
      now.getHours()
    )}:${pad(now.getMinutes())}`

    const newRow: BackupHistoryRow = {
      id: `BKP-${now.getTime()}`,
      createdAt,
      sizeMB: 0,
      status: 'RUNNING',
      note: '手動バックアップ'
    }

    history.value = [newRow, ...history.value]

    // Simulate API delay
    await new Promise((r) => setTimeout(r, 900))

    newRow.status = 'SUCCESS'
    newRow.sizeMB = Number((120 + Math.random() * 20).toFixed(1))

    // Update list to reflect success
    history.value = [newRow, ...history.value.slice(1)]

    isBackingUp.value = false
    resultMessage.value = `バックアップ完了：${newRow.createdAt} / ${newRow.sizeMB}MB`
  }

  const openRestoreConfirm = (row: BackupHistoryRow) => {
    selectedRow.value = row
    restoreReason.value = ''
    restoreReasonTouched.value = false
    restoreConfirmOpen.value = true
  }

  const closeRestoreModal = () => {
    restoreConfirmOpen.value = false
    selectedRow.value = null
    restoreReason.value = ''
    restoreReasonTouched.value = false
  }

  const doRestore = async () => {
    restoreReasonTouched.value = true
    if (!restoreReasonValid.value || !selectedRow.value) return

    restoreConfirmOpen.value = false
    isRestoring.value = true
    resultMessage.value = null

    // Simulate API delay
    await new Promise((r) => setTimeout(r, 900))

    isRestoring.value = false
    resultMessage.value = `復元完了（仮）：${selectedRow.value.createdAt} / 理由：${restoreReason.value.trim()}`
    selectedRow.value = null
  }

  // Helpers
  const statusText = (s: BackupStatus) => {
    if (s === 'SUCCESS') return '成功'
    if (s === 'FAILED') return '失敗'
    return '実行中'
  }

  const statusColor = (s: BackupStatus) => {
    if (s === 'SUCCESS') return 'success'
    if (s === 'FAILED') return 'error'
    return 'warning'
  }

  return {
    // State
    loadingHistory,
    history,
    nextBackup,
    backupConfirmOpen,
    isBackingUp,
    restoreConfirmOpen,
    selectedRow,
    restoreReason,
    restoreReasonTouched,
    isRestoring,
    resultMessage,
    headers: backupHistoryHeaders,

    // Computed
    lastBackup,
    restoreReasonValid,

    // Methods
    goBack,
    openBackupConfirm,
    doBackup,
    openRestoreConfirm,
    closeRestoreModal,
    doRestore,
    rowOf,
    statusText,
    statusColor
  }
}
