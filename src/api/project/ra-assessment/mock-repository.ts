/**
 * DEV ONLY -- Mock repository for ra-assessment.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { RaAssessmentRepository } from './repository'
import { mockGetRaAssessmentData, mockSaveRaAssessmentData } from './mock-data'

const createMockRaAssessmentRepository = (): RaAssessmentRepository => ({
  getRaAssessment: async (_id, _v) => {
    await mockDelay()
    return mockGetRaAssessmentData
  },
  saveRaAssessment: async (_id, _v, _body) => {
    await mockDelay()
    return mockSaveRaAssessmentData
  },
})

export default createMockRaAssessmentRepository
