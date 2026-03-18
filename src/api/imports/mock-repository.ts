import { mockDelay } from '@/common/utils/mock'
import type { ImportsRepository } from './repository'
import {
  mockValidateImportResponse,
  mockConfirmImportResponse,
} from './mock-data'

const createMockImportsRepository = (): ImportsRepository => ({
  validateRaMasterImport: async () => {
    await mockDelay()
    return mockValidateImportResponse
  },
  confirmRaMasterImport: async () => {
    await mockDelay()
    return mockConfirmImportResponse
  },
})

export default createMockImportsRepository
