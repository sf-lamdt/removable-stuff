/**
 * DEV ONLY -- Mock data for project overview.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetProjectOverviewResponseDTO } from './types'

export const mockProjectOverviewMap: Record<string, GetProjectOverviewResponseDTO> = { // TODO: MOCK
  'PRJ-2025-00001': {
    project_id: 'PRJ-2025-00001',
    project_code: '25-00001',
    project_name: '変電所改修工事',
    customer_name: 'トヨタ自動車株式会社',
    cm_name: '田中 太郎',
    sales_name: '中部セールス',
    project_start_date: '2025-06-01',
    project_end_date: '2025-09-30',
    contract_amount: 15000000,
    current_version: 2,
    latest_version_id: 'VER-2025-00001-02',
    status: 'APPROVED',
    status_display: '承認済',
    ra_meeting_status: 'COMPLETED',
    ra_meeting_status_display: '実施済',
    work_location_factory: '元町工場',
    construction_safety_manager_mobile: '080-1234-5678',
    client_contact_name: '佐藤 部長',
    client_contact_tel: '052-555-5678',
    ra_mode: 'FULL_RA',
    cpic_name: '田中 花子',
    construction_company_name: '山田電気工業株式会社',
    created_at: '2025-04-01T09:00:00Z',
    can_copy: true,
    version_history: [
      {
        version_id: 'VER-2025-00001-02',
        version_number: 2,
        status: 'APPROVED',
        status_display: '承認済',
        is_baseline: true,
        approved_by: '山本 承認者',
        approved_at: '2025-05-20T14:30:00Z'
      },
      {
        version_id: 'VER-2025-00001-01',
        version_number: 1,
        status: 'APPROVED',
        status_display: '承認済',
        is_baseline: false,
        approved_by: '山本 承認者',
        approved_at: '2025-04-10T10:00:00Z'
      }
    ]
  },
  'PRJ-2025-00002': {
    project_id: 'PRJ-2025-00002',
    project_code: '25-00002',
    project_name: '配電盤設置工事',
    customer_name: '本田技研工業株式会社',
    cm_name: '鈴木 一郎',
    sales_name: '関西セールス',
    project_start_date: '2025-07-15',
    project_end_date: '2025-10-31',
    contract_amount: 8500000,
    current_version: 1,
    latest_version_id: 'VER-2025-00002-01',
    status: 'AWAITING_SUBMISSION',
    status_display: '申請待ち中',
    ra_meeting_status: 'NOT_COMPLETED',
    ra_meeting_status_display: '未実施',
    work_location_factory: '鈴鹿工場',
    construction_safety_manager_mobile: '090-9876-5432',
    client_contact_name: '木村 課長',
    client_contact_tel: '06-1234-5678',
    ra_mode: 'SIMPLE_RA',
    cpic_name: '佐藤 次郎',
    construction_company_name: '関西電設株式会社',
    created_at: '2025-06-10T10:00:00Z',
    can_copy: true,
    version_history: [
      {
        version_id: 'VER-2025-00002-01',
        version_number: 1,
        status: 'AWAITING_SUBMISSION',
        status_display: '申請待ち中',
        is_baseline: false,
        approved_by: null,
        approved_at: null
      }
    ]
  },
  'PRJ-2025-00003': {
    project_id: 'PRJ-2025-00003',
    project_code: '25-00003',
    project_name: '高圧受電設備点検',
    customer_name: '日産自動車株式会社',
    cm_name: '田中 太郎',
    sales_name: '東京セールス',
    project_start_date: '2025-08-01',
    project_end_date: '2025-11-30',
    contract_amount: null,
    current_version: 1,
    latest_version_id: 'VER-2025-00003-01',
    status: 'DRAFT',
    status_display: '一時保存中',
    ra_meeting_status: 'NOT_COMPLETED',
    ra_meeting_status_display: '未実施',
    work_location_factory: null,
    construction_safety_manager_mobile: null,
    client_contact_name: null,
    client_contact_tel: null,
    ra_mode: null,
    cpic_name: '田中 花子',
    construction_company_name: null,
    created_at: '2025-06-15T08:30:00Z',
    can_copy: true,
    version_history: [
      {
        version_id: 'VER-2025-00003-01',
        version_number: 1,
        status: 'DRAFT',
        status_display: '一時保存中',
        is_baseline: false,
        approved_by: null,
        approved_at: null
      }
    ]
  }
}

// Default fallback for unknown project IDs
export const mockDefaultProjectOverview: GetProjectOverviewResponseDTO = mockProjectOverviewMap['PRJ-2025-00001']
