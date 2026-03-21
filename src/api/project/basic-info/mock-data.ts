/**
 * DEV ONLY -- Mock data for basic-info.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetBasicInfoResponseDTO, SaveBasicInfoResponseDTO } from './types'

export const mockGetBasicInfoData: GetBasicInfoResponseDTO = { // TODO: MOCK
  basic_info_id: 'BI-2025-00001-02',
  project_id: 'PRJ-2025-00001',
  project_code: '25-00001',
  project_status: 'AWAITING_SUBMISSION',
  version_id: 'VER-2025-00001-02',
  version_number: 2,
  is_baseline: false,
  is_editable: true,
  section1_1: {
    cpic_id: 'USR-00078',
    cpic_name: '田中 花子',
    cpic_tel: '03-8765-4321',
    cpic_dept_code: 'DEPT01',
    cpic_dept_name: '東京第1営業部',
    cm_id: 'USR-00042',
    cm_name: '田中 太郎',
    cm_tel: '03-1234-5678'
  },
  section1_2: {
    client_order_number: 'TYT-2025-8801',
    project_name: '変電所改修工事',
    project_start_date: '2025-06-01',
    project_end_date: '2025-09-30'
  },
  section1_3: {
    sales_id: 'uuid-sales-05',
    sales_code: 'SALES-05',
    sales_name: '中部セールス',
    work_location_id: 'CUST-0010',
    work_location_company_code: 'TYT001',
    work_location_company_name: 'トヨタ自動車株式会社',
    client_dept_name: '生産技術部',
    client_contact_name: '佐藤 部長',
    client_contact_tel: '052-555-5678'
  },
  section1_4: {
    contract_type: '元請',
    ordering_company_id: null,
    ordering_company_name: null,
    construction_parent_order_number: '2025-MEIJI-0188'
  },
  section1_5: {
    contract_amount: 15000000
  },
  section1_6: {
    work_location_factory: '元町工場',
    work_location_address: '愛知県豊田市元町1-1',
    work_location_building: '第3工場棟',
    work_location_pillar_number: 'C-12',
    site_dept_name: '設備管理課',
    site_contact_name: '伊藤 係長',
    site_contact_tel: '052-555-9999'
  },
  section1_7: {
    contractor_id: 'CONT-0055',
    construction_company_name: '山田電気工業株式会社',
    construction_contact_name: '山田 次郎',
    construction_contact_tel: '052-555-0001',
    construction_safety_manager: '鈴木 安全',
    construction_safety_manager_mobile: '080-1234-5678'
  },
  section1_8: {
    labor_insurance_work_type_id: 'WT-01',
    labor_insurance_work_type_name: '電気工事業'
  },
  section1_9: {
    emergency_contact_setting: 'RPT-CFG-001',
    worker_roster_setting: 'RPT-CFG-002',
    work_instruction_kym_setting: 'RPT-CFG-003',
    company_designated_forms: 'RPT-CFG-004'
  },
  section1_10: {
    risk_flags: [
      { category_code: 'PINCH', category_name: '挟まれ・巻込まれ', is_applicable: true },
      { category_code: 'VEHICLE', category_name: '車輌', is_applicable: false },
      { category_code: 'ELECTRIC', category_name: '感電', is_applicable: true },
      { category_code: 'HEAVY', category_name: '重量物', is_applicable: false },
      { category_code: 'FALL', category_name: '墜落・転落', is_applicable: true },
      { category_code: 'HOTWORK', category_name: '火気作業', is_applicable: false },
      { category_code: 'ENVIRONMENT', category_name: '環境', is_applicable: false }
    ]
  }
}

export const mockSaveBasicInfoData: SaveBasicInfoResponseDTO = { // TODO: MOCK
  basic_info_id: 'BI-2025-00001-02',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  saved_at: '2026-03-04T10:22:00Z'
}
