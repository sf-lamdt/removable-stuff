/**
 * CONTROLLER — Form Field (P-08-01)
 *
 * Composable for managing individual form field state:
 * - Validation (required, maxLength, format)
 * - Touch/Focus tracking
 * - Auto-fill cascade tracking (FR37)
 * - Character width conversion (FR38)
 * - Autocomplete search with debounce (ACT-03)
 */

import { ref, computed, watch, onBeforeUnmount, type Ref } from 'vue'
import { debounce } from '../helpers/debounce.helper'
import type {
  FormFieldConfig,
  AutocompleteSuggestion
} from '../entities/entities'
import {
  FORM_VALIDATION_MESSAGES,
  AUTOCOMPLETE_DEBOUNCE_MS,
  AUTOCOMPLETE_MIN_CHARS,
  AUTOCOMPLETE_MAX_SUGGESTIONS
} from '../consts/form-entry.constants'
import { onBlurConvertWidth } from '../helpers/character-width.helper'

export interface FormFieldControllerOptions {
  /** Field configuration */
  config: FormFieldConfig
  /** Callback when value changes (for parent form tracking) */
  onValueChange?: (fieldId: string, value: unknown) => void
  /** Callback when cascade fill is triggered */
  onCascadeFill?: (fieldId: string, value: unknown) => void
  /** Search function for autocomplete fields */
  searchFn?: (query: string) => Promise<AutocompleteSuggestion[]>
}

export interface FormFieldController {
  /** Current field value */
  value: Ref<unknown>
  /** Error message (empty string = no error) */
  error: Ref<string>
  /** Whether the field has been touched (blurred) */
  touched: Ref<boolean>
  /** Whether the field is currently focused */
  focused: Ref<boolean>
  /** Whether the field was auto-filled from cascade */
  isAutoFilled: Ref<boolean>
  /** Autocomplete suggestions */
  suggestions: Ref<AutocompleteSuggestion[]>
  /** Whether suggestions dropdown is open */
  showSuggestions: Ref<boolean>
  /** Whether suggestions are loading */
  isSearching: Ref<boolean>
  /** Derived: whether the field has an error */
  hasError: Ref<boolean>
  /** Derived: label text with required asterisk */
  labelWithRequired: Ref<string>
  /** Handle input event */
  handleInput: (val: unknown) => void
  /** Handle blur event */
  handleBlur: () => void
  /** Handle focus event */
  handleFocus: () => void
  /** Handle autocomplete suggestion selection */
  handleSelectSuggestion: (suggestion: AutocompleteSuggestion) => void
  /** Handle clearing the field */
  handleClear: () => void
  /** Validate the field (returns true if valid) */
  validate: () => boolean
  /** Reset the field to initial state */
  reset: () => void
  /** Set error from server validation */
  setServerError: (message: string) => void
  /** Clear error */
  clearError: () => void
  /** Focus the field (for scroll-to-error) */
  focus: () => void
}

export const useFormFieldController = (options: FormFieldControllerOptions): FormFieldController => {
  const { config, onValueChange, onCascadeFill, searchFn } = options

  // ==================== State ====================

  const value = ref<unknown>(getDefaultValue(config))
  const error = ref('')
  const touched = ref(false)
  const focused = ref(false)
  const isAutoFilled = ref(false)
  const suggestions = ref<AutocompleteSuggestion[]>([])
  const showSuggestions = ref(false)
  const isSearching = ref(false)

  // Track original value for auto-fill comparison
  const originalValue = ref<unknown>(getDefaultValue(config))

  // Timer for blur dropdown close (memory leak prevention)
  let blurCloseTimer: ReturnType<typeof setTimeout> | null = null

  // ==================== Derived ====================

  const hasError = computed(() => !!error.value)

  const labelWithRequired = computed(() => {
    if (config.required) {
      return `${config.label} *`
    }
    return config.label
  })

  // ==================== Defaults ====================

  function getDefaultValue(cfg: FormFieldConfig): unknown {
    switch (cfg.type) {
      case 'checkbox':
        return false
      case 'number_input':
        return null
      default:
        return ''
    }
  }

  // ==================== Validation ====================

  function validateField(): boolean {
    const val = value.value

    // Required check
    if (config.required) {
      const isEmpty =
        val === null ||
        val === undefined ||
        val === '' ||
        (typeof val === 'string' && val.trim() === '')
      if (isEmpty) {
        error.value = FORM_VALIDATION_MESSAGES.REQUIRED
        return false
      }
    }

    // Max length check (for text/textarea)
    if (
      (config.type === 'text_input' || config.type === 'textarea') &&
      config.maxLength &&
      typeof val === 'string' &&
      val.length > config.maxLength
    ) {
      error.value = FORM_VALIDATION_MESSAGES.MAX_LENGTH(config.maxLength)
      return false
    }

    // Date format check
    if (config.type === 'date_picker' && val && typeof val === 'string') {
      const datePattern = /^\d{4}-\d{2}-\d{2}$/
      if (!datePattern.test(val)) {
        error.value = FORM_VALIDATION_MESSAGES.DATE_FORMAT
        return false
      }
    }

    // Number format check
    if (config.type === 'number_input' && val !== null && val !== undefined && val !== '') {
      if (isNaN(Number(val))) {
        error.value = FORM_VALIDATION_MESSAGES.NUMBER_REQUIRED
        return false
      }
    }

    error.value = ''
    return true
  }

  // ==================== Character Width Conversion (FR38) ====================

  function applyCharWidthConversion(val: unknown): unknown {
    if (
      config.type === 'text_input' &&
      (config as import('../entities/entities').TextFieldConfig).autoConvertWidth !== false &&
      typeof val === 'string'
    ) {
      return onBlurConvertWidth(val)
    }
    if (
      config.type === 'textarea' &&
      (config as import('../entities/entities').TextareaFieldConfig).autoConvertWidth !== false &&
      typeof val === 'string'
    ) {
      return onBlurConvertWidth(val)
    }
    return val
  }

  // ==================== Autocomplete Search (ACT-03) ====================

  const debouncedSearch = debounce(async (query: string) => {
    if (!searchFn || query.length < AUTOCOMPLETE_MIN_CHARS) {
      suggestions.value = []
      showSuggestions.value = false
      isSearching.value = false
      return
    }

    isSearching.value = true
    try {
      const results = await searchFn(query)
      suggestions.value = results.slice(0, AUTOCOMPLETE_MAX_SUGGESTIONS)
      showSuggestions.value = suggestions.value.length > 0 || results.length === 0
    } catch {
      suggestions.value = []
      showSuggestions.value = false
    } finally {
      isSearching.value = false
    }
  }, AUTOCOMPLETE_DEBOUNCE_MS)

  function handleInput(val: unknown): void {
    // Clear auto-fill flag when user types
    if (isAutoFilled.value) {
      isAutoFilled.value = false
    }

    value.value = val
    touched.value = true

    onValueChange?.(config.id, val)

    // Trigger autocomplete search for autocomplete fields
    if (config.type === 'autocomplete' && typeof val === 'string') {
      debouncedSearch(val)
    }

    // Clear error when user starts typing
    if (error.value) {
      const stillInvalid = !validateField()
      if (!stillInvalid) {
        error.value = ''
      }
    }
  }

  function handleBlur(): void {
    focused.value = false
    touched.value = true

    // Apply character width conversion on blur (FR38)
    if (
      config.type === 'text_input' ||
      config.type === 'textarea' ||
      config.type === 'autocomplete'
    ) {
      const converted = applyCharWidthConversion(value.value)
      if (converted !== value.value) {
        value.value = converted
        onValueChange?.(config.id, converted)
      }
    }

    // Validate on blur
    validateField()

    // Close suggestions dropdown with cleanup
    if (blurCloseTimer !== null) clearTimeout(blurCloseTimer)
    blurCloseTimer = setTimeout(() => {
      showSuggestions.value = false
    }, 200)
  }

  function handleFocus(): void {
    focused.value = true
  }

  function handleSelectSuggestion(suggestion: AutocompleteSuggestion): void {
    // Set the selected value
    value.value = suggestion.value
    touched.value = true
    showSuggestions.value = false
    error.value = ''
    isAutoFilled.value = true

    onValueChange?.(config.id, suggestion.value)

    // Trigger cascade fill (FR37)
    if (config.type === 'autocomplete') {
      const cfg = config as import('../entities/entities').AutocompleteFieldConfig
      if (cfg.cascadeFields && suggestion.meta) {
        for (const cascade of cfg.cascadeFields) {
          const cascadeValue = getNestedValue(suggestion.meta, cascade.responsePath)
          if (cascadeValue !== undefined) {
            onCascadeFill?.(cascade.targetFieldId, cascadeValue)
          }
        }
      }
    }
  }

  function handleClear(): void {
    value.value = getDefaultValue(config)
    error.value = ''
    isAutoFilled.value = false
    suggestions.value = []
    showSuggestions.value = false
    onValueChange?.(config.id, value.value)
  }

  function validate(): boolean {
    return validateField()
  }

  function reset(): void {
    value.value = getDefaultValue(config)
    error.value = ''
    touched.value = false
    focused.value = false
    isAutoFilled.value = false
    suggestions.value = []
    showSuggestions.value = false
    if (blurCloseTimer !== null) clearTimeout(blurCloseTimer)
  }

  // ==================== Lifecycle Cleanup ====================

  onBeforeUnmount(() => {
    if (blurCloseTimer !== null) clearTimeout(blurCloseTimer)
  })

  function setServerError(message: string): void {
    error.value = message
  }

  function clearError(): void {
    error.value = ''
  }

  function focus(): void {
    // This would be called from parent to focus the field element
  }

  // ==================== Cascade Fill (FR37) ====================

  // Watch for cascade fill from other fields
  function handleCascadeFill(targetFieldId: string, cascadeValue: unknown): void {
    // This is handled via the parent form controller
  }

  return {
    value,
    error,
    touched,
    focused,
    isAutoFilled,
    suggestions,
    showSuggestions,
    isSearching,
    hasError,
    labelWithRequired,
    handleInput,
    handleBlur,
    handleFocus,
    handleSelectSuggestion,
    handleClear,
    validate,
    reset,
    setServerError,
    clearError,
    focus
  }
}

// ==================== Helpers ====================

function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  return path.split('.').reduce<unknown>((acc: unknown, key: string) => {
    if (acc && typeof acc === 'object' && key in acc) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, obj)
}
