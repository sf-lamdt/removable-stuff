import { mockDelay } from '@/common/utils/mock'
import type { AdminSettingsRepository } from './repository'
import {
  mockGetSettingsResponse,
  mockUpdateSettingsResponse,
  mockTestEmailResponse,
} from './mock-data'

const createMockAdminSettingsRepository = (): AdminSettingsRepository => ({
  getSettings: async () => {
    await mockDelay()
    return mockGetSettingsResponse
  },
  updateSettings: async () => {
    await mockDelay()
    return mockUpdateSettingsResponse
  },
  testEmail: async () => {
    await mockDelay()
    return mockTestEmailResponse
  },
})

export default createMockAdminSettingsRepository
