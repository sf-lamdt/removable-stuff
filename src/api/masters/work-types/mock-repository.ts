/**
 * DEV ONLY -- Mock repository for work-types.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { WorkTypesRepository } from './repository'
import { mockWorkTypesData } from './mock-data'

const createMockWorkTypesRepository = (): WorkTypesRepository => ({
  getWorkTypes: async () => {
    await mockDelay()
    // TODO: MOCK — return all items (no filtering needed)
    return { items: [...mockWorkTypesData.items] }
  }
})

export default createMockWorkTypesRepository
