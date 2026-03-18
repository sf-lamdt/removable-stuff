import { mockDelay } from '@/common/utils/mock'
import type { ScheduleRepository } from './repository'
import { mockGetSchedule, mockSaveSchedule } from './mock-data'

const createMockScheduleRepository = (): ScheduleRepository => ({
  getSchedule: async () => {
    await mockDelay()
    return mockGetSchedule
  },
  saveSchedule: async () => {
    await mockDelay()
    return mockSaveSchedule
  },
})

export default createMockScheduleRepository
