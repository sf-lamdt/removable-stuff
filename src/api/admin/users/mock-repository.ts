import { mockDelay } from '@/common/utils/mock'
import type { AdminUsersRepository } from './repository'
import {
  mockGetUsersResponse,
  mockCreateUserResponse,
  mockUpdateUserResponse,
  mockDeactivateUserResponse,
  mockImportUsersValidateResponse,
  mockImportUsersConfirmResponse,
} from './mock-data'

const createMockAdminUsersRepository = (): AdminUsersRepository => ({
  getUsers: async () => {
    await mockDelay()
    return mockGetUsersResponse
  },
  createUser: async () => {
    await mockDelay()
    return mockCreateUserResponse
  },
  updateUser: async () => {
    await mockDelay()
    return mockUpdateUserResponse
  },
  deactivateUser: async () => {
    await mockDelay()
    return mockDeactivateUserResponse
  },
  importUsersValidate: async () => {
    await mockDelay()
    return mockImportUsersValidateResponse
  },
  importUsersConfirm: async () => {
    await mockDelay()
    return mockImportUsersConfirmResponse
  },
})

export default createMockAdminUsersRepository
