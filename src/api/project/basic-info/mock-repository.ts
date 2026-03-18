import { mockDelay } from '@/common/utils/mock'
import type { BasicInfoRepository } from './repository'
import { mockGetBasicInfo, mockSaveBasicInfo } from './mock-data'

const createMockBasicInfoRepository = (): BasicInfoRepository => ({
  getBasicInfo: async () => {
    await mockDelay()
    return mockGetBasicInfo
  },
  saveBasicInfo: async () => {
    await mockDelay()
    return mockSaveBasicInfo
  },
})

export default createMockBasicInfoRepository
