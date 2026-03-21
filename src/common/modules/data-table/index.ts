/**
 * Data Table Module — P-08-06 (barrel export)
 */

// Entities / types
export * from './entities/entities'

// Constants
export * from './consts/data-table.constants'

// Controller
export { useDataTableState } from './controller/useDataTableState'

// Mock
export * from './mock/data-table.mock'
export { default as createDataTableMockRepository } from './mock/mock-repository'
