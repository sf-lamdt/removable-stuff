import { mockDelay } from '@/common/utils/mock'
import type { ContractorsRepository } from './repository'
import { mockSearchContractorsResponse } from './mock-data'

const createMockContractorsRepository = (): ContractorsRepository => ({
  searchContractors: async () => {
    await mockDelay()
    return mockSearchContractorsResponse
  },
})

export default createMockContractorsRepository
