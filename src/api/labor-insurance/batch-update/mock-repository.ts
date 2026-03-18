import { mockDelay } from '@/common/utils/mock'
import type { InsuranceBatchUpdateRepository } from './repository'
import { mockBatchUpdateInsuranceResponse } from './mock-data'

const createMockInsuranceBatchUpdateRepository = (): InsuranceBatchUpdateRepository => ({
  batchUpdate: async () => {
    await mockDelay()
    return mockBatchUpdateInsuranceResponse
  },
})

export default createMockInsuranceBatchUpdateRepository
