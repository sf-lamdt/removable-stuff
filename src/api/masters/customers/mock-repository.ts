import { mockDelay } from '@/common/utils/mock'
import type { CustomersRepository } from './repository'
import { mockSearchCustomersResponse } from './mock-data'

const createMockCustomersRepository = (): CustomersRepository => ({
  searchCustomers: async () => {
    await mockDelay()
    return mockSearchCustomersResponse
  },
})

export default createMockCustomersRepository
