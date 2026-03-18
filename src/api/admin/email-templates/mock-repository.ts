import { mockDelay } from '@/common/utils/mock'
import type { AdminEmailTemplatesRepository } from './repository'
import {
  mockGetEmailTemplatesResponse,
  mockUpdateEmailTemplateResponse,
} from './mock-data'

const createMockAdminEmailTemplatesRepository = (): AdminEmailTemplatesRepository => ({
  getTemplates: async () => {
    await mockDelay()
    return mockGetEmailTemplatesResponse
  },
  updateTemplate: async () => {
    await mockDelay()
    return mockUpdateEmailTemplateResponse
  },
})

export default createMockAdminEmailTemplatesRepository
