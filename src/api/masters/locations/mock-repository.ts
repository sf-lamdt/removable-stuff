/**
 * DEV ONLY -- Mock repository for locations.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { LocationsRepository } from './repository'
import type { SearchLocationsRequestDTO } from './types'
import { mockLocationsData } from './mock-data'

const createMockLocationsRepository = (): LocationsRepository => ({
  searchLocations: async (params: SearchLocationsRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here
    let items = [...mockLocationsData.items]

    if (params.customer_code) {
      items = items.filter((item) => item.customer_code === params.customer_code)
    }

    if (params.q) {
      const query = params.q.toLowerCase()
      items = items.filter(
        (item) =>
          item.work_location_factory.toLowerCase().includes(query) ||
          item.company_name.toLowerCase().includes(query)
      )
    }

    const limit = params.limit ?? 10
    items = items.slice(0, limit)

    return { items }
  }
})

export default createMockLocationsRepository
