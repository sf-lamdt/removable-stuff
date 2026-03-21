/**
 * DEV ONLY -- Mock repository for contractors.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { ContractorsRepository } from './repository'
import type { SearchContractorsRequestDTO } from './types'
import { mockContractorsData } from './mock-data'

const createMockContractorsRepository = (): ContractorsRepository => ({
  searchContractors: async (params: SearchContractorsRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here
    let items = [...mockContractorsData.items.map((item) => ({ ...item, contacts: [...item.contacts] }))]

    if (params.q) {
      const query = params.q.toLowerCase()
      items = items.filter((item) => item.company_name.toLowerCase().includes(query))
    }

    const limit = params.limit ?? 10
    items = items.slice(0, limit)

    return { items }
  }
})

export default createMockContractorsRepository
