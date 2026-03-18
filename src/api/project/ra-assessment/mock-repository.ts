import { mockDelay } from '@/common/utils/mock'
import type { RaAssessmentRepository } from './repository'
import { mockGetRaAssessment, mockSaveRaAssessment } from './mock-data'

const createMockRaAssessmentRepository = (): RaAssessmentRepository => ({
  getAssessment: async () => {
    await mockDelay()
    return mockGetRaAssessment
  },
  saveAssessment: async () => {
    await mockDelay()
    return mockSaveRaAssessment
  },
})

export default createMockRaAssessmentRepository
