import { mockDelay } from '@/common/utils/mock'
import type { RaMeetingsRepository } from './repository'
import {
  mockGetRaMeetingsResponse,
  mockBatchUpdateMeetingsResponse,
} from './mock-data'

const createMockRaMeetingsRepository = (): RaMeetingsRepository => ({
  getMeetings: async () => {
    await mockDelay()
    return mockGetRaMeetingsResponse
  },
  batchUpdate: async () => {
    await mockDelay()
    return mockBatchUpdateMeetingsResponse
  },
})

export default createMockRaMeetingsRepository
