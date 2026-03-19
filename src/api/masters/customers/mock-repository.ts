/**
 * DEV ONLY -- Mock repository for customers.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { CustomersRepository } from './repository'
import type { SearchCustomersRequestDTO } from './types'
import { mockCustomersData } from './mock-data'

const createMockCustomersRepository = (): CustomersRepository => ({
  searchCustomers: async (params: SearchCustomersRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here
    let items = [...mockCustomersData.items.map((item) => ({ ...item, contacts: [...item.contacts] }))]

    if (params.q) {
      const query = params.q.toLowerCase()
      items = items.filter(
        (item) =>
          item.company_name.toLowerCase().includes(query) ||
          item.work_location_factory.toLowerCase().includes(query)
      )
    }

    const limit = params.limit ?? 10
    items = items.slice(0, limit)

    return { items }
  }
})

export default createMockCustomersRepository
