import { mockDelay } from '@/common/utils/mock'
import type { ExportsRepository } from './repository'

const mockBlob = () => new Blob(['mock'], { type: 'application/octet-stream' })

const createMockExportsRepository = (): ExportsRepository => ({
  exportSignboard: async () => {
    await mockDelay()
    return mockBlob()
  },
  exportRaRecords: async () => {
    await mockDelay()
    return mockBlob()
  },
  exportRaData: async () => {
    await mockDelay()
    return mockBlob()
  },
  exportPersonnel: async () => {
    await mockDelay()
    return mockBlob()
  },
  exportLaborInsuranceBatch: async () => {
    await mockDelay()
    return mockBlob()
  },
  exportProjectList: async () => {
    await mockDelay()
    return mockBlob()
  },
  exportAuditLog: async () => {
    await mockDelay()
    return mockBlob()
  },
})

export default createMockExportsRepository
