/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { GetMasterInquiryRequestDTO, GetMasterInquiryResponseDTO } from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockMasterInquiryRepository from './mock-repository'

export interface MasterInquiryRepository {
  getMasterInquiry: (
    params: GetMasterInquiryRequestDTO,
    signal?: AbortSignal
  ) => Promise<GetMasterInquiryResponseDTO>
}

const createMasterInquiryRepository = (): MasterInquiryRepository => {
  const client = new BaseHttpClient()

  const getMasterInquiry = async (
    params: GetMasterInquiryRequestDTO,
    signal?: AbortSignal
  ): Promise<GetMasterInquiryResponseDTO> => {
    const response = await client.request<GetMasterInquiryResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.MASTERS_INQUIRY,
      params,
      signal
    })

    return response.data
  }

  return { getMasterInquiry }
}

export default isMockEnabled() ? createMockMasterInquiryRepository : createMasterInquiryRepository
