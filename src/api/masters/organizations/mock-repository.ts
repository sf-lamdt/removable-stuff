import { mockDelay } from '@/common/utils/mock'
import type { OrganizationsRepository } from './repository'
import { mockGetOrganizationsResponse } from './mock-data'

const createMockOrganizationsRepository = (): OrganizationsRepository => ({
  getOrganizations: async () => {
    await mockDelay()
    return mockGetOrganizationsResponse
  },
})

export default createMockOrganizationsRepository
