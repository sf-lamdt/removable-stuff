/**
 * DEV ONLY -- Mock repository for organizations.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { OrganizationsRepository } from './repository'
import type { GetOrganizationsRequestDTO } from './types'
import { mockOrganizationsData } from './mock-data'

const createMockOrganizationsRepository = (): OrganizationsRepository => ({
  getOrganizations: async (params: GetOrganizationsRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter/sort logic here
    let items = [...mockOrganizationsData.items]

    if (params.level != null) {
      items = items.filter((item) => item.dept_level === params.level)
    }

    if (params.parent_code) {
      items = items.filter((item) => item.parent_dept_code === params.parent_code)
    }

    if (params.active !== undefined) {
      items = items.filter((item) => item.is_active === params.active)
    }

    if (params.q) {
      const query = params.q.toLowerCase()
      items = items.filter((item) => item.dept_name.toLowerCase().includes(query))
    }

    return { items, total: items.length }
  }
})

export default createMockOrganizationsRepository
