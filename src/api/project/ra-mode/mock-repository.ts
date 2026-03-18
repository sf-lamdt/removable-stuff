import { mockDelay } from '@/common/utils/mock'
import type { RaModeRepository } from './repository'
import {
  mockGetRaSummaryFullRa,
  mockSetRaModeFullRa,
  mockUploadRaFile,
} from './mock-data'

const createMockRaModeRepository = (): RaModeRepository => ({
  getSummary: async () => {
    await mockDelay()
    return mockGetRaSummaryFullRa
  },
  setMode: async () => {
    await mockDelay()
    return mockSetRaModeFullRa
  },
  uploadFile: async () => {
    await mockDelay()
    return mockUploadRaFile
  },
  downloadFile: async () => {
    await mockDelay()
    return new Blob(['mock-ra-file-content'], { type: 'application/pdf' })
  },
})

export default createMockRaModeRepository
