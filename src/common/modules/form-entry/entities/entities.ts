/**
 * DOMAIN ENTITIES — Form Entry (P-08-01)
 *
 * Domain types for the reusable form entry pattern:
 * - FormFieldConfig: Configuration for a single form field
 * - FormFieldType: Supported field type enum
 * - AutocompleteResult: Search suggestion result
 * - AutocompleteResponse: API response for autocomplete
 * - FieldValidationResult: Validation result with error message
 * - CascadeConfig: Configuration for auto-fill cascade
 * - UnsavedChangesState: State for unsaved changes detection
 */

import type { ValidationRule } from '@/common/const/validation-rules'

// ==================== Field Types ====================

export type FormFieldType =
  | 'text_input'
  | 'textarea'
  | 'dropdown'
  | 'autocomplete'
  | 'date_picker'
  | 'number_input'
  | 'radio_group'
  | 'checkbox'
  | 'file_upload'

// ==================== Field Config ====================

export interface BaseFieldConfig {
  /** Unique field identifier */
  id: string
  /** Japanese label displayed above the field */
  label: string
  /** Field type */
  type: FormFieldType
  /** Whether the field is required */
  required?: boolean
  /** Help text shown below the field */
  hint?: string
  /** Placeholder text */
  placeholder?: string
  /** Maximum character length (for text/textarea) */
  maxLength?: number
  /** Whether the field is disabled (read-only) */
  disabled?: boolean
  /** CSS class for the field container */
  cssClass?: string
  /** Tab order */
  tabIndex?: number
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: 'text_input'
  /** Auto-convert character width on blur (FR38) */
  autoConvertWidth?: boolean
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  type: 'textarea'
  /** Number of visible rows */
  rows?: number
  /** Whether to show character counter */
  showCharCount?: boolean
  /** Auto-convert character width on blur (FR38) */
  autoConvertWidth?: boolean
}

export interface DropdownOption {
  title: string
  value: string | number | boolean
  disabled?: boolean
}

export interface DropdownFieldConfig extends BaseFieldConfig {
  type: 'dropdown'
  /** Dropdown options */
  items: DropdownOption[]
  /** Whether to allow clearing the selection */
  clearable?: boolean
}

export interface AutocompleteFieldConfig extends BaseFieldConfig {
  type: 'autocomplete'
  /** API endpoint or search function ID for suggestions */
  searchApiId: string
  /** Minimum characters before triggering search */
  minSearchChars?: number
  /** Maximum number of suggestions to show */
  maxSuggestions?: number
  /** Fields to cascade-fill when a suggestion is selected (FR37) */
  cascadeFields?: CascadeMapping[]
  /** Debounce delay in ms */
  debounceMs?: number
}

export interface DateFieldConfig extends BaseFieldConfig {
  type: 'date_picker'
  /** Minimum selectable date */
  minDate?: string
  /** Maximum selectable date */
  maxDate?: string
  /** Date format (default: YYYY-MM-DD) */
  format?: string
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: 'number_input'
  /** Minimum value */
  min?: number
  /** Maximum value */
  max?: number
  /** Whether to show ¥ prefix (for monetary fields) */
  currencyPrefix?: boolean
  /** Number of decimal places */
  decimals?: number
}

export interface RadioOption {
  title: string
  value: string
  disabled?: boolean
}

export interface RadioFieldConfig extends BaseFieldConfig {
  type: 'radio_group'
  /** Radio button options */
  items: RadioOption[]
}

export interface CheckboxFieldConfig extends BaseFieldConfig {
  type: 'checkbox'
  /** Checkbox color */
  color?: string
}

export interface FileUploadFieldConfig extends BaseFieldConfig {
  type: 'file_upload'
  /** Accepted file extensions */
  accept?: string
  /** Maximum file size in MB */
  maxSizeMb?: number
  /** Whether to allow multiple files */
  multiple?: boolean
}

export type FormFieldConfig =
  | TextFieldConfig
  | TextareaFieldConfig
  | DropdownFieldConfig
  | AutocompleteFieldConfig
  | DateFieldConfig
  | NumberFieldConfig
  | RadioFieldConfig
  | CheckboxFieldConfig
  | FileUploadFieldConfig

// ==================== Cascade / Auto-fill ====================

export interface CascadeMapping {
  /** Source field ID that triggers the cascade */
  sourceFieldId: string
  /** Target field ID to auto-fill */
  targetFieldId: string
  /** Path in the API response to extract the value */
  responsePath: string
  /** Whether the target field was auto-filled (vs user-edited) */
  isAutoFilled?: boolean
}

export interface CascadeData {
  [targetFieldId: string]: {
    value: unknown
    isAutoFilled: boolean
  }
}

// ==================== Autocomplete ====================

export interface AutocompleteSuggestion {
  /** Display text */
  label: string
  /** Value to set */
  value: string
  /** Additional data for cascade fill */
  meta?: Record<string, unknown>
}

export interface AutocompleteResponse {
  suggestions: AutocompleteSuggestion[]
  totalCount: number
}

export interface AutocompleteSearchParams {
  query: string
  maxResults?: number
}

// ==================== Validation ====================

export interface FieldError {
  fieldId: string
  message: string
}

export interface FormValidationResult {
  isValid: boolean
  errors: FieldError[]
  firstErrorFieldId: string | null
}

export interface ServerValidationError {
  field: string
  message: string
}

// ==================== Unsaved Changes ====================

export type UnsavedChangesAction = 'cancel' | 'save-draft' | 'discard'

export interface UnsavedChangesState {
  isDirty: boolean
  showDialog: boolean
}

// ==================== Form State ====================

export interface FormFieldState {
  value: unknown
  error: string
  touched: boolean
  focused: boolean
  isAutoFilled: boolean
}

export interface FormState {
  fields: Record<string, FormFieldState>
  isLoading: boolean
  isSubmitting: boolean
}
