/**
 * MODAL DIALOG CONTROLLER (P-08-02)
 *
 * Composable that manages modal dialog state and actions.
 * Used by all modal dialog components (DL-03-01, DL-03-03, DL-03-05, DL-03-06,
 * DL-06-03, DL-07-01, DL-08-01, DL-08-02, DL-08-04).
 *
 * This controller is the **ONLY** layer allowed to use:
 * - Vue reactivity APIs (ref, reactive, computed)
 * - localStorage / sessionStorage
 * - Vue Router (useRouter)
 * - Pinia stores (useToast, useAppDisplay)
 */

import { ref, computed } from 'vue'
import type {
  DialogVariant,
  DialogSize,
  DeleteRequestContext,
  ToastVariant
} from '../entities/entities'
import {
  DIALOG_ERROR_MESSAGES,
  DELETE_REQUEST_LIMITS,
  DIALOG_TITLES
} from '../consts/modal-dialog.constants'
import { useToast } from '@/common/composables/useToast'

// ==================== Modal Dialog Types ====================

export interface ModalDialogState {
  isOpen: boolean
  title: string
  primaryLabel: string
  cancelLabel: string
  variant: DialogVariant
  size: DialogSize
  persistent: boolean
  destructive: boolean
  loading: boolean
  disabled: boolean
  focusFirstInput: boolean
}

export interface DeleteRequestState {
  isOpen: boolean
  context: DeleteRequestContext | null
  reason: string
  reasonError: string | null
  loading: boolean
}

export interface ToastState {
  isOpen: boolean
  message: string
  description: string
  variant: ToastVariant
  duration: number
}

// ==================== Controller ====================

export const useModalDialogController = () => {
  // ==================== Shared Toast ====================
  const toast = useToast()

  // ==================== Base Modal Dialog State ====================
  const modalState = ref<ModalDialogState>({
    isOpen: false,
    title: '',
    primaryLabel: 'OK',
    cancelLabel: 'キャンセル',
    variant: 'default',
    size: 'medium',
    persistent: false,
    destructive: false,
    loading: false,
    disabled: false,
    focusFirstInput: false
  })

  // ==================== Delete Request State ====================
  const deleteRequestState = ref<DeleteRequestState>({
    isOpen: false,
    context: null,
    reason: '',
    reasonError: null,
    loading: false
  })

  // ==================== Base Modal Actions ====================

  const openModal = (options: Partial<ModalDialogState> = {}) => {
    modalState.value = {
      ...modalState.value,
      ...options,
      isOpen: true
    }
  }

  const closeModal = () => {
    modalState.value.isOpen = false
  }

  const setModalLoading = (loading: boolean) => {
    modalState.value.loading = loading
  }

  const setModalDisabled = (disabled: boolean) => {
    modalState.value.disabled = disabled
  }

  // ==================== Delete Request Actions ====================

  const openDeleteRequestDialog = (context: DeleteRequestContext) => {
    deleteRequestState.value = {
      isOpen: true,
      context,
      reason: '',
      reasonError: null,
      loading: false
    }
  }

  const closeDeleteRequestDialog = () => {
    deleteRequestState.value.isOpen = false
    deleteRequestState.value.reason = ''
    deleteRequestState.value.reasonError = null
  }

  const validateDeleteReason = (): boolean => {
    const reason = deleteRequestState.value.reason.trim()

    if (reason.length === 0) {
      deleteRequestState.value.reasonError = DIALOG_ERROR_MESSAGES.DELETE_REASON_REQUIRED
      return false
    }

    if (reason.length > DELETE_REQUEST_LIMITS.reasonMaxLength) {
      deleteRequestState.value.reasonError = DIALOG_ERROR_MESSAGES.DELETE_REASON_MAX_LENGTH
      return false
    }

    deleteRequestState.value.reasonError = null
    return true
  }

  const setDeleteRequestLoading = (loading: boolean) => {
    deleteRequestState.value.loading = loading
  }

  // ==================== Toast Actions (DL-08-04) ====================

  const showSuccessToast = (message: string, description?: string) => {
    toast.success(message, description)
  }

  const showErrorToast = (message: string, description?: string) => {
    toast.error(message, description)
  }

  const showWarningToast = (message: string, description?: string) => {
    toast.warning(message, description)
  }

  const showInfoToast = (message: string, description?: string) => {
    toast.info(message, description)
  }

  // ==================== Computed ====================

  const isDestructiveDialog = computed(() => modalState.value.destructive)

  const dialogMaxWidth = computed(() => {
    switch (modalState.value.size) {
      case 'small':
        return 400
      case 'large':
        return 700
      default:
        return 500
    }
  })

  // ==================== Default Dialog Factories ====================

  /**
   * Open a generic confirmation dialog (DL-08-01 Variant A)
   */
  const openConfirmDialog = (options: {
    title?: string
    message?: string
    okText?: string
    okColor?: string
    dangerous?: boolean
  }) => {
    openModal({
      title: options.title ?? DIALOG_TITLES.confirmation,
      primaryLabel: options.okText ?? 'OK',
      cancelLabel: 'キャンセル',
      variant: options.dangerous ? 'destructive' : 'default',
      size: 'small',
      persistent: true,
      destructive: options.dangerous ?? false
    })
  }

  /**
   * Open a delete confirmation dialog (DL-03-03)
   */
  const openDeleteConfirmDialog = (options: {
    title?: string
    itemName?: string
  }) => {
    openModal({
      title: options.title ?? DIALOG_TITLES.deleteConfirm,
      primaryLabel: '削除',
      cancelLabel: 'キャンセル',
      variant: 'destructive',
      size: 'small',
      persistent: true,
      destructive: true
    })
  }

  return {
    // Toast
    showSuccessToast,
    showErrorToast,
    showWarningToast,
    showInfoToast,

    // Base modal state
    modalState,

    // Base modal actions
    openModal,
    closeModal,
    setModalLoading,
    setModalDisabled,

    // Delete request state
    deleteRequestState,

    // Delete request actions
    openDeleteRequestDialog,
    closeDeleteRequestDialog,
    validateDeleteReason,
    setDeleteRequestLoading,

    // Computed
    isDestructiveDialog,
    dialogMaxWidth,

    // Dialog factories
    openConfirmDialog,
    openDeleteConfirmDialog
  }
}
