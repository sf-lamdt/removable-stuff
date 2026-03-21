import { isMockEnabled } from '@/common/utils/mock'
import createMockRaUploadRepository from './mock-repository'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import type { UploadRaFileResponseDTO } from './types'

export interface RaUploadRepository {
  uploadRaFile: (id: string, v: number, file: File) => Promise<UploadRaFileResponseDTO>
}

const createRaUploadRepository = (): RaUploadRepository => {
  const client = new BaseHttpClient()

  const uploadRaFile = async (id: string, v: number, file: File): Promise<UploadRaFileResponseDTO> => {
    // TODO: MOCK
    return (await import('./mock-repository')).default().uploadRaFile(id, v, file)

    const formData = new FormData()
    formData.append('file', file)

    const response = await client.request<UploadRaFileResponseDTO>({
      method: HttpMethod.POST,
      path: API_URLS.PROJECT_RA_UPLOAD.replace(':id', id).replace(':v', String(v)),
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
  }

  return { uploadRaFile }
}

export default isMockEnabled() ? createMockRaUploadRepository : createRaUploadRepository
