/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockAdminUsersRepository from './mock-repository'
import type {
  GetUsersRequestDTO,
  GetUsersResponseDTO,
  CreateUserRequestDTO,
  CreateUserResponseDTO,
  UpdateUserRequestDTO,
  UpdateUserResponseDTO,
  DeactivateUserResponseDTO,
  ImportUsersValidateResponseDTO,
  ImportUsersConfirmResponseDTO
} from './types'

export interface AdminUsersRepository {
  getUsers: (params?: GetUsersRequestDTO, signal?: AbortSignal) => Promise<GetUsersResponseDTO>
  createUser: (
    requestDTO: CreateUserRequestDTO,
    signal?: AbortSignal
  ) => Promise<CreateUserResponseDTO>
  updateUser: (
    id: string,
    requestDTO: UpdateUserRequestDTO,
    signal?: AbortSignal
  ) => Promise<UpdateUserResponseDTO>
  deactivateUser: (id: string, signal?: AbortSignal) => Promise<DeactivateUserResponseDTO>
  importUsersValidate: (
    file: File,
    signal?: AbortSignal
  ) => Promise<ImportUsersValidateResponseDTO>
  importUsersConfirm: (
    uploadSessionId: string,
    signal?: AbortSignal
  ) => Promise<ImportUsersConfirmResponseDTO>
}

const createAdminUsersRepository = (): AdminUsersRepository => {
  const client = new BaseHttpClient()

  const getUsers = async (
    params?: GetUsersRequestDTO,
    signal?: AbortSignal
  ): Promise<GetUsersResponseDTO> => {
    const response = await client.request<GetUsersResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_USERS,
      params,
      signal
    })
    return response.data
  }

  const createUser = async (
    requestDTO: CreateUserRequestDTO,
    signal?: AbortSignal
  ): Promise<CreateUserResponseDTO> => {
    const response = await client.request<CreateUserResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.ADMIN_USERS,
      data: requestDTO,
      signal
    })
    return response.data
  }

  const updateUser = async (
    id: string,
    requestDTO: UpdateUserRequestDTO,
    signal?: AbortSignal
  ): Promise<UpdateUserResponseDTO> => {
    const response = await client.request<UpdateUserResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.ADMIN_USER_DETAIL.replace(':id', id),
      data: requestDTO,
      signal
    })
    return response.data
  }

  const deactivateUser = async (
    id: string,
    signal?: AbortSignal
  ): Promise<DeactivateUserResponseDTO> => {
    const response = await client.request<DeactivateUserResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.ADMIN_USER_DEACTIVATE.replace(':id', id),
      signal
    })
    return response.data
  }

  const importUsersValidate = async (
    file: File,
    signal?: AbortSignal
  ): Promise<ImportUsersValidateResponseDTO> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('confirm', 'false')

    const response = await client.request<ImportUsersValidateResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.ADMIN_USERS_IMPORT,
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      signal
    })
    return response.data
  }

  const importUsersConfirm = async (
    uploadSessionId: string,
    signal?: AbortSignal
  ): Promise<ImportUsersConfirmResponseDTO> => {
    const response = await client.request<ImportUsersConfirmResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.ADMIN_USERS_IMPORT,
      data: { confirm: true, uploadSessionId },
      signal
    })
    return response.data
  }

  return { getUsers, createUser, updateUser, deactivateUser, importUsersValidate, importUsersConfirm }
}

export default isMockEnabled() ? createMockAdminUsersRepository : createAdminUsersRepository
