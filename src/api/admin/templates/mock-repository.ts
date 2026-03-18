import { mockDelay } from '@/common/utils/mock'
import type { AdminTemplatesRepository } from './repository'
import { mockUploadTemplateResponse } from './mock-data'

const createMockAdminTemplatesRepository = (): AdminTemplatesRepository => ({
  uploadExportTemplate: async () => {
    await mockDelay()
    return mockUploadTemplateResponse
  },
  uploadImportTemplate: async () => {
    await mockDelay()
    return mockUploadTemplateResponse
  },
})

export default createMockAdminTemplatesRepository
