/**
 * CONTROLLER — Form Entry (P-08-01)
 *
 * Main controller composable for a form.
 * Manages form-level state, validation, server error mapping,
 * unsaved changes detection, and submit flow.
 */

import { ref, computed, watch, reactive, type Ref } from 'vue'
import type {
  FormFieldConfig,
  FormFieldState,
  FieldError,
  FormValidationResult,
  ServerValidationError,
  UnsavedChangesState
} from '../entities/entities'

export interface FormEntryControllerOptions {
  /** Initial field values */
  initialValues?: Record<string, unknown>
  /** Field configurations */
  fields: FormFieldConfig[]
  /** Called when form is submitted (return true to mark as saved) */
  onSubmit?: (values: Record<string, unknown>) => Promise<boolean>
  /** Called when save-draft is triggered */
  onSaveDraft?: (values: Record<string, unknown>) => Promise<void>
  /** Called when navigate-away is blocked */
  onDirtyDetected?: () => void
}

export interface FormEntryController {
  // Field states
  fieldStates: Record<string, FormFieldState>

  // Form state
  isLoading: Ref<boolean>
  isSubmitting: Ref<boolean>
  isDirty: Ref<boolean>
  submitError: Ref<string | null>

  // Unsaved changes dialog
  unsavedChanges: UnsavedChangesState

  // Computed
  isValid: Ref<boolean>
  firstErrorFieldId: Ref<string | null>
  canSubmit: Ref<boolean>

  // Field management
  getFieldValue: (fieldId: string) => unknown
  setFieldValue: (fieldId: string, value: unknown) => void
  setFieldError: (fieldId: string, message: string) => void
  clearFieldError: (fieldId: string) => void
  getFieldState: (fieldId: string) => FormFieldState | undefined
  isFieldAutoFilled: (fieldId: string) => boolean

  // Field lifecycle
  registerField: (fieldId: string) => void
  unregisterField: (fieldId: string) => void

  // Validation
  validateField: (fieldId: string) => boolean
  validateAll: () => FormValidationResult

  // Submit
  handleSubmit: () => Promise<boolean>

  // Unsaved changes
  showUnsavedDialog: () => void
  hideUnsavedDialog: () => void
  handleUnsavedDiscard: () => void
  handleUnsavedSaveDraft: () => Promise<void>
  handleUnsavedCancel: () => void
  markAsSaved: () => void

  // Scroll to first error
  scrollToFirstError: () => void

  // Reset
  resetForm: () => void

  // Set server validation errors
  setServerErrors: (errors: ServerValidationError[]) => void

  // Cascade fill (FR37)
  cascadeFill: (targetFieldId: string, value: unknown) => void
}

// ==================== Helpers ====================

function getDefaultFieldValue(config: FormFieldConfig | undefined): unknown {
  if (!config) return ''
  switch (config.type) {
    case 'checkbox':
      return false
    case 'number_input':
      return null
    default:
      return ''
  }
}

// ==================== Controller ====================

export const useFormEntryController = (options: FormEntryControllerOptions): FormEntryController => {
  const { initialValues = {}, fields, onSubmit, onSaveDraft, onDirtyDetected } = options

  // ==================== Field States ====================

  const fieldStates = reactive<Record<string, FormFieldState>>({})

  // Initialize field states from config
  for (const field of fields) {
    fieldStates[field.id] = {
      value: initialValues[field.id] ?? getDefaultFieldValue(field),
      error: '',
      touched: false,
      focused: false,
      isAutoFilled: false
    }
  }

  // ==================== Form State ====================

  const isLoading = ref(false)
  const isSubmitting = ref(false)
  const isDirty = ref(false)
  const submitError = ref<string | null>(null)

  // Original values for dirty detection
  const originalValues = reactive<Record<string, unknown>>({ ...initialValues })

  // ==================== Unsaved Changes ====================

  const unsavedChanges = reactive<UnsavedChangesState>({
    isDirty: false,
    showDialog: false
  })

  // ==================== Computed ====================

  const isValid = computed(() => {
    return Object.values(fieldStates).every((state) => !state.error)
  })

  const firstErrorFieldId = computed(() => {
    for (const field of fields) {
      const state = fieldStates[field.id]
      if (state?.error) return field.id
    }
    return null
  })

  const canSubmit = computed(() => isValid.value && !isSubmitting.value)

  // ==================== Dirty Detection ====================

  watch(
    () => Object.fromEntries(Object.entries(fieldStates).map(([k, v]) => [k, v.value])),
    (currentValues) => {
      const dirty = Object.keys(currentValues).some((key) => {
        const current = currentValues[key]
        const original = originalValues[key]
        return JSON.stringify(current) !== JSON.stringify(original)
      })
      isDirty.value = dirty
      unsavedChanges.isDirty = dirty
    },
    { deep: true }
  )

  // ==================== Field Management ====================

  function getFieldValue(fieldId: string): unknown {
    return fieldStates[fieldId]?.value
  }

  function setFieldValue(fieldId: string, value: unknown): void {
    const state = fieldStates[fieldId]
    if (state) {
      state.value = value
      state.touched = true
    }
  }

  function setFieldError(fieldId: string, message: string): void {
    const state = fieldStates[fieldId]
    if (state) {
      state.error = message
    }
  }

  function clearFieldError(fieldId: string): void {
    const state = fieldStates[fieldId]
    if (state) {
      state.error = ''
    }
  }

  function getFieldState(fieldId: string): FormFieldState | undefined {
    return fieldStates[fieldId]
  }

  function isFieldAutoFilled(fieldId: string): boolean {
    return fieldStates[fieldId]?.isAutoFilled ?? false
  }

  function registerField(fieldId: string): void {
    if (!fieldStates[fieldId]) {
      const fieldConfig = fields.find((f) => f.id === fieldId)
      fieldStates[fieldId] = {
        value: initialValues[fieldId] ?? getDefaultFieldValue(fieldConfig),
        error: '',
        touched: false,
        focused: false,
        isAutoFilled: false
      }
    }
  }

  function unregisterField(fieldId: string): void {
    delete fieldStates[fieldId]
  }

  // ==================== Validation ====================

  function validateField(fieldId: string): boolean {
    const state = fieldStates[fieldId]
    const fieldConfig = fields.find((f) => f.id === fieldId)
    if (!state || !fieldConfig) return true

    const val = state.value

    // Required check
    if (fieldConfig.required) {
      const isEmpty =
        val === null || val === undefined || val === '' || (typeof val === 'string' && val.trim() === '')
      if (isEmpty) {
        state.error = '必須項目です。'
        return false
      }
    }

    // Max length check
    if (
      (fieldConfig.type === 'text_input' || fieldConfig.type === 'textarea') &&
      fieldConfig.maxLength &&
      typeof val === 'string' &&
      val.length > fieldConfig.maxLength
    ) {
      state.error = `入力文字数が上限を超えています。(${fieldConfig.maxLength}文字以内)`
      return false
    }

    // Date format
    if (fieldConfig.type === 'date_picker' && val && typeof val === 'string') {
      const datePattern = /^\d{4}-\d{2}-\d{2}$/
      if (!datePattern.test(val)) {
        state.error = '入力形式が正しくありません。'
        return false
      }
    }

    // Number format
    if (fieldConfig.type === 'number_input' && val !== null && val !== undefined && val !== '') {
      if (isNaN(Number(val))) {
        state.error = '数値を入力してください。'
        return false
      }
    }

    state.error = ''
    return true
  }

  function validateAll(): FormValidationResult {
    let allValid = true
    const errors: FieldError[] = []
    let firstErrFieldId: string | null = null

    for (const field of fields) {
      const valid = validateField(field.id)
      const state = fieldStates[field.id]
      if (!valid && state) {
        allValid = false
        errors.push({ fieldId: field.id, message: state.error })
        if (!firstErrFieldId) {
          firstErrFieldId = field.id
        }
      }
    }

    return { isValid: allValid, errors, firstErrorFieldId: firstErrFieldId }
  }

  // ==================== Submit ====================

  async function handleSubmit(): Promise<boolean> {
    submitError.value = null

    // Validate all fields (ACT-06)
    const result = validateAll()
    if (!result.isValid) {
      scrollToFirstError()
      return false
    }

    isSubmitting.value = true
    try {
      const values = Object.fromEntries(Object.entries(fieldStates).map(([k, v]) => [k, v.value]))

      if (onSubmit) {
        const success = await onSubmit(values)
        if (success) {
          markAsSaved()
        }
        return success
      }
      return true
    } catch (err) {
      submitError.value = err instanceof Error ? err.message : '保存に失敗しました。'
      return false
    } finally {
      isSubmitting.value = false
    }
  }

  // ==================== Unsaved Changes ====================

  function showUnsavedDialog(): void {
    if (isDirty.value) {
      unsavedChanges.showDialog = true
      onDirtyDetected?.()
    }
  }

  function hideUnsavedDialog(): void {
    unsavedChanges.showDialog = false
  }

  function markAsSaved(): void {
    for (const field of fields) {
      originalValues[field.id] = fieldStates[field.id]?.value
    }
    isDirty.value = false
    unsavedChanges.isDirty = false
  }

  function handleUnsavedDiscard(): void {
    for (const field of fields) {
      const state = fieldStates[field.id]
      if (state) {
        state.value = originalValues[field.id]
        state.error = ''
        state.touched = false
        state.isAutoFilled = false
      }
    }
    isDirty.value = false
    unsavedChanges.isDirty = false
    unsavedChanges.showDialog = false
  }

  async function handleUnsavedSaveDraft(): Promise<void> {
    if (onSaveDraft) {
      const values = Object.fromEntries(Object.entries(fieldStates).map(([k, v]) => [k, v.value]))
      await onSaveDraft(values)
    }
    markAsSaved()
    unsavedChanges.showDialog = false
  }

  function handleUnsavedCancel(): void {
    unsavedChanges.showDialog = false
  }

  // ==================== Scroll to Error ====================

  function scrollToFirstError(): void {
    const firstErrorId = firstErrorFieldId.value
    if (firstErrorId) {
      const el = document.getElementById(firstErrorId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        const input = el.querySelector<HTMLElement>('input, textarea, select, [contenteditable]')
        input?.focus()
      }
    }
  }

  // ==================== Reset ====================

  function resetForm(): void {
    for (const field of fields) {
      const state = fieldStates[field.id]
      if (state) {
        state.value = initialValues[field.id] ?? getDefaultFieldValue(field)
        state.error = ''
        state.touched = false
        state.focused = false
        state.isAutoFilled = false
      }
    }
    submitError.value = null
    isDirty.value = false
    unsavedChanges.isDirty = false
  }

  // ==================== Server Errors ====================

  function setServerErrors(errors: ServerValidationError[]): void {
    for (const field of fields) {
      const state = fieldStates[field.id]
      if (state) {
        state.error = ''
      }
    }

    for (const serverError of errors) {
      const fieldId = serverError.field
      const state = fieldStates[fieldId]
      if (state) {
        state.error = serverError.message
      } else {
        submitError.value = serverError.message
      }
    }
  }

  // ==================== Cascade Fill (FR37) ====================

  function cascadeFill(targetFieldId: string, value: unknown): void {
    const state = fieldStates[targetFieldId]
    if (state) {
      state.value = value
      state.isAutoFilled = true
      state.touched = true
    }
  }

  return {
    fieldStates,
    isLoading,
    isSubmitting,
    isDirty,
    submitError,
    unsavedChanges,
    isValid,
    firstErrorFieldId,
    canSubmit,
    getFieldValue,
    setFieldValue,
    setFieldError,
    clearFieldError,
    getFieldState,
    isFieldAutoFilled,
    registerField,
    unregisterField,
    validateField,
    validateAll,
    handleSubmit,
    showUnsavedDialog,
    hideUnsavedDialog,
    handleUnsavedDiscard,
    handleUnsavedSaveDraft,
    handleUnsavedCancel,
    markAsSaved,
    scrollToFirstError,
    resetForm,
    setServerErrors,
    cascadeFill
  }
}
