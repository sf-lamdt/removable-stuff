import { mockDelay } from '@/common/utils/mock'
import type { AuditLogsRepository } from './repository'
import { mockGetAuditLogsResponse } from './mock-data'

const createMockAuditLogsRepository = (): AuditLogsRepository => ({
  getAuditLogs: async () => {
    await mockDelay()
    return mockGetAuditLogsResponse
  },
})

export default createMockAuditLogsRepository
