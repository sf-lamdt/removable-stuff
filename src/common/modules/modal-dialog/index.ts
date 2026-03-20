/**
 * Modal Dialog Module — P-08-02 (barrel export)
 */

// Entities / types
export * from './entities/entities'

// Constants
export * from './consts/modal-dialog.constants'

// Controller
export { useModalDialogController } from './controller/useModalDialogController'

// Mock
export * from './mock/modal-dialog.mock'
export { default as createModalDialogMockRepository } from './mock/mock-repository'
