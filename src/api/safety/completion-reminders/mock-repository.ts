import { mockDelay } from '@/common/utils/mock'
import type { CompletionRemindersRepository } from './repository'
import {
  mockGetRemindersResponse,
  mockSendRemindersResponse,
} from './mock-data'

const createMockCompletionRemindersRepository = (): CompletionRemindersRepository => ({
  getReminders: async () => {
    await mockDelay()
    return mockGetRemindersResponse
  },
  sendReminders: async () => {
    await mockDelay()
    return mockSendRemindersResponse
  },
})

export default createMockCompletionRemindersRepository
