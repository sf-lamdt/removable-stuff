import { mockDelay } from '@/common/utils/mock'
import type { ProjectDeleteRepository } from './repository'

const createMockProjectDeleteRepository = (): ProjectDeleteRepository => ({
  deleteDraft: async () => {
    await mockDelay()
  },
})

export default createMockProjectDeleteRepository
