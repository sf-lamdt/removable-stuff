/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockAuditLogsRepository from './mock-repository'
import type { GetAuditLogsRequestDTO, GetAuditLogsResponseDTO } from './types'

export interface AuditLogsRepository {
  getAuditLogs: (
    params?: GetAuditLogsRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetAuditLogsResponseDTO>
}

const createAuditLogsRepository = (): AuditLogsRepository => {
  const client = new BaseHttpClient()

  const getAuditLogs = async (
    params?: GetAuditLogsRequestDTO,
    signal?: AbortSignal
  ): Promise<GetAuditLogsResponseDTO> => {
    const response = await client.request<GetAuditLogsResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.ADMIN_AUDIT_LOGS,
      params,
      signal
    })
    return response.data
  }

  return { getAuditLogs }
}

export default isMockEnabled() ? createMockAuditLogsRepository : createAuditLogsRepository
