import { mockDelay } from '@/common/utils/mock'
import type { AdminMasterSyncRepository } from './repository'
import {
  mockGetSyncDashboardResponse,
  mockUploadSyncResponse,
  mockConfirmSyncResponse,
  mockGetSyncHistoryResponse,
} from './mock-data'

const createMockAdminMasterSyncRepository = (): AdminMasterSyncRepository => ({
  getDashboard: async () => {
    await mockDelay()
    return mockGetSyncDashboardResponse
  },
  uploadSync: async () => {
    await mockDelay()
    return mockUploadSyncResponse
  },
  confirmSync: async () => {
    await mockDelay()
    return mockConfirmSyncResponse
  },
  getHistory: async () => {
    await mockDelay()
    return mockGetSyncHistoryResponse
  },
  downloadTemplate: async () => {
    await mockDelay()
    return new Blob(['mock'], { type: 'application/octet-stream' })
  },
})

export default createMockAdminMasterSyncRepository
