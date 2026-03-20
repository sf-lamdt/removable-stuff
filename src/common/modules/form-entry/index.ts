/**
 * Form Entry Module — P-08-01 (barrel export)
 */

// Entities / types
export * from './entities/entities'

// Controller composables
export { useFormEntryController } from './controller/useFormEntryController'
export { useFormFieldController } from './controller/useFormFieldController'

// Unsaved changes
export { useUnsavedChanges } from './composables/useUnsavedChanges'

// Helpers
export { convertCharacterWidth, onBlurConvertWidth } from './helpers/character-width.helper'
export { debounce } from './helpers/debounce.helper'

// Constants
export * from './consts/form-entry.constants'

// Mock
export * from './mock/form-entry.mock'
export { default as createFormEntryMockRepository } from './mock/mock-repository'
