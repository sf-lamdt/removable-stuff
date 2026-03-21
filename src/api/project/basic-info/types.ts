// ─── Section DTOs ───────────────────────────────────────

export interface Section1_1 {
  cpic_id: string
  cpic_name: string
  cpic_tel: string
  cpic_dept_code: string
  cpic_dept_name: string
  cm_id: string
  cm_name: string
  cm_tel: string
}

export interface Section1_2 {
  client_order_number: string
  project_name: string
  project_start_date: string
  project_end_date: string
}

export interface Section1_3 {
  sales_id: string
  sales_code: string
  sales_name: string
  work_location_id: string
  work_location_company_code: string
  work_location_company_name: string
  client_dept_name: string
  client_contact_name: string
  client_contact_tel: string
}

export interface Section1_4 {
  contract_type: string
  ordering_company_id: string | null
  ordering_company_name: string | null
  construction_parent_order_number: string
}

export interface Section1_5 {
  contract_amount: number
}

export interface Section1_6 {
  work_location_factory: string
  work_location_address: string
  work_location_building: string
  work_location_pillar_number: string
  site_dept_name: string
  site_contact_name: string
  site_contact_tel: string
}

export interface Section1_7 {
  contractor_id: string
  construction_company_name: string
  construction_contact_name: string
  construction_contact_tel: string
  construction_safety_manager: string
  construction_safety_manager_mobile: string
}

export interface Section1_8 {
  labor_insurance_work_type_id: string
  labor_insurance_work_type_name: string
}

export interface Section1_9 {
  emergency_contact_setting: string
  worker_roster_setting: string
  work_instruction_kym_setting: string
  company_designated_forms: string
}

export interface RiskFlag {
  category_code: string
  category_name: string
  is_applicable: boolean
}

export interface Section1_10 {
  risk_flags: RiskFlag[]
}

// ─── Request / Response DTOs ────────────────────────────

export interface GetBasicInfoRequestDTO {
  id: string
  v: number
}

export interface GetBasicInfoResponseDTO {
  basic_info_id: string
  project_id: string
  project_code: string
  project_status: string
  version_id: string
  version_number: number
  is_baseline: boolean
  is_editable: boolean
  section1_1: Section1_1
  section1_2: Section1_2
  section1_3: Section1_3
  section1_4: Section1_4
  section1_5: Section1_5
  section1_6: Section1_6
  section1_7: Section1_7
  section1_8: Section1_8
  section1_9: Section1_9
  section1_10: Section1_10
}

export interface SaveBasicInfoRiskFlag {
  category_code: string
  is_applicable: boolean
}

export interface SaveBasicInfoRequestDTO {
  save_mode: 'DRAFT' | 'SUBMIT'
  cpic_id?: string | null
  cpic_name?: string | null
  cpic_tel?: string | null
  cpic_dept_code?: string | null
  cpic_dept_name?: string | null
  cm_id?: string | null
  cm_name?: string | null
  cm_tel?: string | null
  client_order_number?: string | null
  project_name?: string | null
  project_start_date?: string | null
  project_end_date?: string | null
  sales_id?: string | null
  sales_name?: string | null
  work_location_id?: string | null
  work_location_company_code?: string | null
  work_location_company_name?: string | null
  client_dept_name?: string | null
  client_contact_name?: string | null
  client_contact_tel?: string | null
  work_location_factory?: string | null
  work_location_address?: string | null
  work_location_building?: string | null
  work_location_pillar_number?: string | null
  site_dept_name?: string | null
  site_contact_name?: string | null
  site_contact_tel?: string | null
  contract_type?: '元請' | '下請' | null
  construction_company_name?: string | null
  construction_safety_manager?: string | null
  construction_safety_manager_mobile?: string | null
  construction_contact_name?: string | null
  construction_contact_tel?: string | null
  contractor_id?: string | null
  construction_parent_order_number?: string | null
  labor_insurance_work_type_id?: string | null
  contract_amount?: number | null
  ordering_company_id?: string | null
  ordering_company_name?: string | null
  risk_flags?: SaveBasicInfoRiskFlag[]
  emergency_contact_setting?: string | null
  worker_roster_setting?: string | null
  work_instruction_kym_setting?: string | null
  company_designated_forms?: string | null
}

export interface SaveBasicInfoResponseDTO {
  basic_info_id: string
  project_id: string
  version_id: string
  saved_at: string
}
