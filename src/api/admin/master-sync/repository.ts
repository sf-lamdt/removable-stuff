/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockAdminMasterSyncRepository from './mock-repository'
import type {
  GetSyncDashboardResponseDTO,
  UploadSyncResponseDTO,
  ConfirmSyncRequestDTO,
  ConfirmSyncResponseDTO,
  GetSyncHistoryRequestDTO,
  GetSyncHistoryResponseDTO
} from './types'

export interface AdminMasterSyncRepository {
  getDashboard: (signal?: AbortSignal) => Promise<GetSyncDashboardResponseDTO>
  uploadSync: (
    entity: string,
    file: File,
    signal?: AbortSignal
  ) => Promise<UploadSyncResponseDTO>
  confirmSync: (
    entity: string,
    requestDTO: ConfirmSyncRequestDTO,
    signal?: AbortSignal
  ) => Promise<ConfirmSyncResponseDTO>
  getHistory: (
    params?: GetSyncHistoryRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetSyncHistoryResponseDTO>
  downloadTemplate: (entity: string, signal?: AbortSignal) => Promise<Blob>
}

const createAdminMasterSyncRepository = (): AdminMasterSyncRepository => {
  const client = new BaseHttpClient()

  const getDashboard = async (
    signal?: AbortSignal
  ): Promise<GetSyncDashboardResponseDTO> => {
    const response = await client.request<GetSyncDashboardResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_MASTER_SYNC_DASHBOARD,
      signal
    })
    return response.data
  }

  const uploadSync = async (
    entity: string,
    file: File,
    signal?: AbortSignal
  ): Promise<UploadSyncResponseDTO> => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await client.request<UploadSyncResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.ADMIN_MASTER_SYNC_UPLOAD.replace(':entity', entity),
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      signal
    })
    return response.data
  }

  const confirmSync = async (
    entity: string,
    requestDTO: ConfirmSyncRequestDTO,
    signal?: AbortSignal
  ): Promise<ConfirmSyncResponseDTO> => {
    const response = await client.request<ConfirmSyncResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.ADMIN_MASTER_SYNC_CONFIRM.replace(':entity', entity),
      data: requestDTO,
      signal
    })
    return response.data
  }

  const getHistory = async (
    params?: GetSyncHistoryRequestDTO,
    signal?: AbortSignal
  ): Promise<GetSyncHistoryResponseDTO> => {
    const response = await client.request<GetSyncHistoryResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_MASTER_SYNC_HISTORY,
      params,
      signal
    })
    return response.data
  }

  const downloadTemplate = async (
    entity: string,
    signal?: AbortSignal
  ): Promise<Blob> => {
    const response = await client.request<Blob>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_MASTER_SYNC_TEMPLATE.replace(':entity', entity),
      headers: { Accept: 'application/octet-stream' },
      signal
    })
    return response.data
  }

  return { getDashboard, uploadSync, confirmSync, getHistory, downloadTemplate }
}

export default isMockEnabled() ? createMockAdminMasterSyncRepository : createAdminMasterSyncRepository
