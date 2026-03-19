// Request DTO (query params for GET)
export interface GetReportSheetConfigRequestDTO {
  report_type?: number
  active?: boolean
}

// Response DTO — matches API response .data shape
export interface GetReportSheetConfigResponseDTO {
  report_types: ReportType[]
}

export interface ReportType {
  report_type: number
  report_type_label: string
  options: ReportSheetOption[]
}

export interface ReportSheetOption {
  config_id: string
  option_name: string
  sheet_names: string[]
  display_order: number
  is_active: boolean
}
