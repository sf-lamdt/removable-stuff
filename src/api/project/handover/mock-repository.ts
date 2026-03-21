/**
 * DEV ONLY -- Mock repository for project handover.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { HandoverProjectRepository } from './repository'
import { mockHandoverProjectData } from './mock-data'

const createMockHandoverProjectRepository = (): HandoverProjectRepository => ({
  handoverProject: async (id, params) => {
    await mockDelay()
    // TODO: MOCK
    return {
      ...mockHandoverProjectData,
      project_id: id,
      handover_to: {
        user_id: params.cm_id,
        full_name: '田中 太郎'
      }
    }
  }
})

export default createMockHandoverProjectRepository
