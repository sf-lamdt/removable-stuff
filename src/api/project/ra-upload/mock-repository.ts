/**
 * DEV ONLY -- Mock repository for ra-upload.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { RaUploadRepository } from './repository'
import { mockUploadRaFileData } from './mock-data'

const createMockRaUploadRepository = (): RaUploadRepository => ({
  uploadRaFile: async (_id, _v, _file) => {
    await mockDelay()
    return mockUploadRaFileData
  },
})

export default createMockRaUploadRepository
