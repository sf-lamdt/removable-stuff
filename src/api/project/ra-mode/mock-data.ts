import type {
  GetRaSummaryResponseDTO,
  SetRaModeResponseDTO,
  UploadRaFileResponseDTO,
} from './types'

// ==================== RA Summary - Full RA mode ====================

export const mockGetRaSummaryFullRa: GetRaSummaryResponseDTO = {
  raSummaryId: 'RAS-001',
  projectId: 'PRJ-2026-001',
  versionId: 'VER-001',
  raMode: 'FULL_RA',
  customerRaFile: null,
}

// ==================== RA Summary - Customer File mode ====================

export const mockGetRaSummaryCustomerFile: GetRaSummaryResponseDTO = {
  raSummaryId: 'RAS-002',
  projectId: 'PRJ-2026-002',
  versionId: 'VER-002',
  raMode: 'CUSTOMER_FILE',
  customerRaFile: {
    fileSource: 'CUSTOMER_UPLOAD',
    originalFilename: 'トヨタ自動車_リスクアセスメント_2026.pdf',
    uploadedAt: '2026-03-10T14:20:00+09:00',
  },
}

// ==================== RA Summary - Not yet selected ====================

export const mockGetRaSummaryEmpty: GetRaSummaryResponseDTO = {
  raSummaryId: 'RAS-003',
  projectId: 'PRJ-2026-003',
  versionId: 'VER-003',
  raMode: null,
  customerRaFile: null,
}

// ==================== Set RA Mode ====================

export const mockSetRaModeFullRa: SetRaModeResponseDTO = {
  raSummaryId: 'RAS-001',
  projectId: 'PRJ-2026-001',
  versionId: 'VER-001',
  raMode: 'FULL_RA',
  customerRaFileCleared: false,
}

export const mockSetRaModeCustomerFile: SetRaModeResponseDTO = {
  raSummaryId: 'RAS-002',
  projectId: 'PRJ-2026-002',
  versionId: 'VER-002',
  raMode: 'CUSTOMER_FILE',
  customerRaFileCleared: true,
}

// ==================== Upload RA File ====================

export const mockUploadRaFile: UploadRaFileResponseDTO = {
  raSummaryId: 'RAS-002',
  originalFilename: 'トヨタ自動車_リスクアセスメント_2026.pdf',
  fileSizeBytes: 2457600,
  uploadedAt: '2026-03-18T11:00:00+09:00',
}
