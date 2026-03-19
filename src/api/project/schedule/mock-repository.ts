/**
 * DEV ONLY -- Mock repository for schedule.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { ScheduleRepository } from './repository'
import { mockGetScheduleData, mockSaveScheduleData } from './mock-data'

const createMockScheduleRepository = (): ScheduleRepository => ({
  getSchedule: async (_id, _v) => {
    await mockDelay()
    return mockGetScheduleData
  },
  saveSchedule: async (_id, _v, _body) => {
    await mockDelay()
    return mockSaveScheduleData
  },
})

export default createMockScheduleRepository
