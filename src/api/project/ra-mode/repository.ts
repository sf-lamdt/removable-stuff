/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type {
  SetRaModeRequestDTO,
  GetRaSummaryResponseDTO,
  SetRaModeResponseDTO,
  UploadRaFileResponseDTO
} from './types'
import { isMockEnabled } from '@/common/utils/mock'
import createMockRaModeRepository from './mock-repository'

export interface RaModeRepository {
  getSummary: (id: string, v: number, signal?: AbortSignal) => Promise<GetRaSummaryResponseDTO>
  setMode: (
    id: string,
    v: number,
    requestDTO: SetRaModeRequestDTO,
    signal?: AbortSignal
  ) => Promise<SetRaModeResponseDTO>
  uploadFile: (
    id: string,
    v: number,
    file: File,
    signal?: AbortSignal
  ) => Promise<UploadRaFileResponseDTO>
  downloadFile: (id: string, v: number, signal?: AbortSignal) => Promise<Blob>
}

const createRaModeRepository = (): RaModeRepository => {
  const client = new BaseHttpClient()

  const getSummary = async (
    id: string,
    v: number,
    signal?: AbortSignal
  ): Promise<GetRaSummaryResponseDTO> => {
    const response = await client.request<GetRaSummaryResponseDTO>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_RA_SUMMARY.replace(':id', id).replace(':v', v.toString()),
      signal
    })

    return response.data
  }

  const setMode = async (
    id: string,
    v: number,
    requestDTO: SetRaModeRequestDTO,
    signal?: AbortSignal
  ): Promise<SetRaModeResponseDTO> => {
    const response = await client.request<SetRaModeResponseDTO>({
      method: HttpMethod.PUT,
      path: API_URLS.PROJECT_RA_MODE.replace(':id', id).replace(':v', v.toString()),
      data: requestDTO,
      signal
    })

    return response.data
  }

  const uploadFile = async (
    id: string,
    v: number,
    file: File,
    signal?: AbortSignal
  ): Promise<UploadRaFileResponseDTO> => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await client.request<UploadRaFileResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_RA_UPLOAD.replace(':id', id).replace(':v', v.toString()),
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      signal
    })

    return response.data
  }

  const downloadFile = async (
    id: string,
    v: number,
    signal?: AbortSignal
  ): Promise<Blob> => {
    const response = await client.request<Blob>({
      method: HttpMethod.GET,
      path: API_URLS.PROJECT_RA_DOWNLOAD.replace(':id', id).replace(':v', v.toString()),
      headers: { Accept: 'application/octet-stream' },
      signal
    })

    return response.data
  }

  return { getSummary, setMode, uploadFile, downloadFile }
}

export default isMockEnabled() ? createMockRaModeRepository : createRaModeRepository
