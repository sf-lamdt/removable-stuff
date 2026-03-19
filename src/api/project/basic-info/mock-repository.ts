/**
 * DEV ONLY -- Mock repository for basic-info.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { BasicInfoRepository } from './repository'
import { mockGetBasicInfoData, mockSaveBasicInfoData } from './mock-data'

const createMockBasicInfoRepository = (): BasicInfoRepository => ({
  getBasicInfo: async (_id, _v) => {
    await mockDelay()
    return mockGetBasicInfoData
  },
  saveBasicInfo: async (_id, _v, _body) => {
    await mockDelay()
    return mockSaveBasicInfoData
  },
})

export default createMockBasicInfoRepository
