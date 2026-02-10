/**
 * UX-004: Form Validation Composable
 * Real-time form validation with proper timing
 */

import { ref, computed, type Ref } from 'vue'
import type { ValidationRule } from '../const/validation-rules'

export interface FieldConfig {
  value: Ref<any>
  rules: ValidationRule[]
  hint?: string
}

export interface FieldState {
  error: Ref<string>
  touched: Ref<boolean>
  focused: Ref<boolean>
  hint: Ref<string>
}

export const useFormValidation = () => {
  const fields = new Map<string, FieldConfig>()
  const fieldStates = new Map<string, FieldState>()

  /**
   * Register a field for validation
   */
  const registerField = (name: string, config: FieldConfig) => {
    fields.set(name, config)
    fieldStates.set(name, {
      error: ref(''),
      touched: ref(false),
      focused: ref(false),
      hint: ref(config.hint || '')
    })
  }

  /**
   * Get field state
   */
  const getFieldState = (name: string): FieldState | undefined => {
    return fieldStates.get(name)
  }

  /**
   * Validate a single field
   */
  const validateField = (name: string): boolean => {
    const config = fields.get(name)
    const state = fieldStates.get(name)

    if (!config || !state) return true

    // Run all validation rules
    for (const rule of config.rules) {
      const error = rule(config.value.value)
      if (error) {
        state.error.value = error
        return false
      }
    }

    state.error.value = ''
    return true
  }

  /**
   * Handle field focus
   * Show hint text
   */
  const handleFocus = (name: string) => {
    const state = fieldStates.get(name)
    if (state) {
      state.focused.value = true
    }
  }

  /**
   * Handle field input
   * Clear error if value becomes valid (immediate positive feedback)
   */
  const handleInput = (name: string) => {
    const config = fields.get(name)
    const state = fieldStates.get(name)

    if (!config || !state) return

    // Only clear error if field was previously invalid
    if (state.error.value) {
      // Check if now valid
      let isValid = true
      for (const rule of config.rules) {
        const error = rule(config.value.value)
        if (error) {
          isValid = false
          break
        }
      }

      // Clear error if now valid
      if (isValid) {
        state.error.value = ''
      }
    }
  }

  /**
   * Handle field blur
   * Full validation, show error if invalid
   */
  const handleBlur = (name: string) => {
    const state = fieldStates.get(name)
    if (state) {
      state.focused.value = false
      state.touched.value = true
    }

    // Run full validation
    validateField(name)
  }

  /**
   * Validate all fields
   * Returns true if all valid
   */
  const validateAll = (): boolean => {
    let isValid = true
    let firstErrorField: string | null = null

    // Validate all fields
    for (const [name] of fields) {
      const fieldValid = validateField(name)
      if (!fieldValid) {
        isValid = false
        if (!firstErrorField) {
          firstErrorField = name
        }
      }
    }

    return isValid
  }

  /**
   * Get all validation errors
   */
  const getAllErrors = (): string[] => {
    const errors: string[] = []
    for (const [, state] of fieldStates) {
      if (state.error.value) {
        errors.push(state.error.value)
      }
    }
    return errors
  }

  /**
   * Check if form is valid
   */
  const isFormValid = computed(() => {
    for (const [, state] of fieldStates) {
      if (state.error.value) return false
    }
    return true
  })

  /**
   * Check if form has been touched
   */
  const isFormTouched = computed(() => {
    for (const [, state] of fieldStates) {
      if (state.touched.value) return true
    }
    return false
  })

  /**
   * Reset all fields
   */
  const resetForm = () => {
    for (const [, state] of fieldStates) {
      state.error.value = ''
      state.touched.value = false
      state.focused.value = false
    }
  }

  /**
   * Reset a single field
   */
  const resetField = (name: string) => {
    const state = fieldStates.get(name)
    if (state) {
      state.error.value = ''
      state.touched.value = false
      state.focused.value = false
    }
  }

  return {
    registerField,
    getFieldState,
    validateField,
    handleFocus,
    handleInput,
    handleBlur,
    validateAll,
    getAllErrors,
    isFormValid,
    isFormTouched,
    resetForm,
    resetField
  }
}
