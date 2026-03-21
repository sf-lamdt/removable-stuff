/**
 * DEV ONLY -- Mock repository for users.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { UsersRepository } from './repository'
import type { SearchUsersRequestDTO } from './types'
import { mockUsersData } from './mock-data'

const createMockUsersRepository = (): UsersRepository => ({
  searchUsers: async (params: SearchUsersRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here
    let items = [...mockUsersData.items]

    if (params.q) {
      const query = params.q.toLowerCase()
      items = items.filter((item) => item.full_name.toLowerCase().includes(query))
    }

    if (params.user_role) {
      items = items.filter((item) => item.user_role === params.user_role)
    }

    if (params.dept_code) {
      items = items.filter((item) => item.dept_code === params.dept_code)
    }

    const limit = params.limit ?? 10
    items = items.slice(0, limit)

    return { items }
  }
})

export default createMockUsersRepository
