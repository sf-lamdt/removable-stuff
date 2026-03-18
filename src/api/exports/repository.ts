/**
 * REPOSITORY
 *
 * Returns DTO - usecase handles mapping to domain.
 * All export methods return Blob for file download.
 */

import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import { API_URLS } from '@/common/const/urls'
import { isMockEnabled } from '@/common/utils/mock'
import createMockExportsRepository from './mock-repository'
import type {
  ExportLaborInsuranceBatchRequestDTO,
  ExportProjectListRequestDTO,
  ExportAuditLogRequestDTO
} from './types'

export interface ExportsRepository {
  exportSignboard: (params: Record<string, unknown>, signal?: AbortSignal) => Promise<Blob>
  exportRaRecords: (params: Record<string, unknown>, signal?: AbortSignal) => Promise<Blob>
  exportRaData: (params: Record<string, unknown>, signal?: AbortSignal) => Promise<Blob>
  exportPersonnel: (params: Record<string, unknown>, signal?: AbortSignal) => Promise<Blob>
  exportLaborInsuranceBatch: (
    requestDTO: ExportLaborInsuranceBatchRequestDTO,
    signal?: AbortSignal
  ) => Promise<Blob>
  exportProjectList: (
    requestDTO: ExportProjectListRequestDTO,
    signal?: AbortSignal
  ) => Promise<Blob>
  exportAuditLog: (requestDTO: ExportAuditLogRequestDTO, signal?: AbortSignal) => Promise<Blob>
}

const createExportsRepository = (): ExportsRepository => {
  const client = new BaseHttpClient()

  const exportFile = async (
    path: string,
    data: unknown,
    signal?: AbortSignal
  ): Promise<Blob> => {
    const response = await client.request<Blob>({
      method: HttpMethod.POST,
      path,
      data,
      headers: { Accept: 'application/octet-stream' },
      signal
    })
    return response.data
  }

  const exportSignboard = (params: Record<string, unknown>, signal?: AbortSignal) =>
    exportFile(API_URLS.EXPORT_SIGNBOARD, params, signal)

  const exportRaRecords = (params: Record<string, unknown>, signal?: AbortSignal) =>
    exportFile(API_URLS.EXPORT_RA_RECORDS, params, signal)

  const exportRaData = (params: Record<string, unknown>, signal?: AbortSignal) =>
    exportFile(API_URLS.EXPORT_RA_DATA, params, signal)

  const exportPersonnel = (params: Record<string, unknown>, signal?: AbortSignal) =>
    exportFile(API_URLS.EXPORT_PERSONNEL_BY_DATE, params, signal)

  const exportLaborInsuranceBatch = (
    requestDTO: ExportLaborInsuranceBatchRequestDTO,
    signal?: AbortSignal
  ) => exportFile(API_URLS.EXPORT_LABOR_INSURANCE_BATCH, requestDTO, signal)

  const exportProjectList = (requestDTO: ExportProjectListRequestDTO, signal?: AbortSignal) =>
    exportFile(API_URLS.EXPORT_PROJECT_LIST, requestDTO, signal)

  const exportAuditLog = (requestDTO: ExportAuditLogRequestDTO, signal?: AbortSignal) =>
    exportFile(API_URLS.EXPORT_AUDIT_LOG, requestDTO, signal)

  return {
    exportSignboard,
    exportRaRecords,
    exportRaData,
    exportPersonnel,
    exportLaborInsuranceBatch,
    exportProjectList,
    exportAuditLog
  }
}

export default isMockEnabled() ? createMockExportsRepository : createExportsRepository
