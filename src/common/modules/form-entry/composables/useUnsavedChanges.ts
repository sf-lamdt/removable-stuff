/**
 * UNSAVED CHANGES COMPOSABLE (P-08-01, ACT-07)
 *
 * Detects unsaved form changes and handles navigation away.
 * Shows DL-08-01 Variant B dialog when user tries to navigate with unsaved changes.
 */

import { ref, onMounted, onBeforeUnmount, type Ref } from 'vue'

export interface UnsavedChangesOptions {
  /** Whether the form has unsaved changes */
  isDirty: () => boolean
  /** Callback when user chooses to discard */
  onDiscard?: () => void
  /** Callback when user chooses to save draft */
  onSaveDraft?: () => void | Promise<void>
  /** Whether to listen to browser beforeunload */
  listenBrowser?: boolean
}

export interface UnsavedChangesReturn {
  /** Whether the dialog is currently open */
  showDialog: Ref<boolean>
  /** Open the unsaved changes dialog */
  openDialog: () => void
  /** Close the unsaved changes dialog */
  closeDialog: () => void
  /** Discard changes and navigate */
  discardAndNavigate: () => void
  /** Save draft and navigate */
  saveDraftAndNavigate: () => Promise<void>
  /** Cancel and stay on form */
  cancelAndStay: () => void
}

export const useUnsavedChanges = (options: UnsavedChangesOptions): UnsavedChangesReturn => {
  const { isDirty, onDiscard, onSaveDraft, listenBrowser = true } = options

  const showDialog = ref(false)

  // Navigation target when dialog was triggered
  let pendingNavigation: (() => void) | null = null

  // ==================== Browser beforeunload ====================

  const handleBeforeUnload = (e: BeforeUnloadEvent) => {
    if (isDirty()) {
      e.preventDefault()
      e.returnValue = ''
      return ''
    }
  }

  onMounted(() => {
    if (listenBrowser) {
      window.addEventListener('beforeunload', handleBeforeUnload)
    }
  })

  onBeforeUnmount(() => {
    if (listenBrowser) {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  })

  // ==================== Dialog Control ====================

  function openDialog(): void {
    showDialog.value = true
  }

  function closeDialog(): void {
    showDialog.value = false
    pendingNavigation = null
  }

  function discardAndNavigate(): void {
    closeDialog()
    onDiscard?.()
  }

  async function saveDraftAndNavigate(): Promise<void> {
    if (onSaveDraft) {
      await onSaveDraft()
    }
    closeDialog()
  }

  function cancelAndStay(): void {
    closeDialog()
    pendingNavigation = null
  }

  return {
    showDialog,
    openDialog,
    closeDialog,
    discardAndNavigate,
    saveDraftAndNavigate,
    cancelAndStay
  }
}
