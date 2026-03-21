/**
 * DEV ONLY -- Mock data for report-sheet-config.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetReportSheetConfigResponseDTO } from './types'

export const mockReportSheetConfigData: GetReportSheetConfigResponseDTO = { // TODO: MOCK
  report_types: [
    {
      report_type: 1,
      report_type_label: '緊急連絡表設定',
      options: [
        {
          config_id: 'RSC-001',
          option_name: '標準緊急連絡表',
          sheet_names: ['Sheet1', '緊急連絡'],
          display_order: 1,
          is_active: true
        },
        {
          config_id: 'RSC-002',
          option_name: '簡易版緊急連絡表',
          sheet_names: ['緊急連絡'],
          display_order: 2,
          is_active: true
        }
      ]
    },
    {
      report_type: 2,
      report_type_label: '作業者名簿・資格一覧表',
      options: [
        {
          config_id: 'RSC-010',
          option_name: '標準作業者名簿',
          sheet_names: ['名簿', '作業者一覧', '資格一覧'],
          display_order: 1,
          is_active: true
        }
      ]
    },
    {
      report_type: 3,
      report_type_label: '作業指示書・KYM実施記録',
      options: [
        {
          config_id: 'RSC-020',
          option_name: '標準KY表',
          sheet_names: ['KY表', '指示書'],
          display_order: 1,
          is_active: true
        },
        {
          config_id: 'RSC-021',
          option_name: '詳細KY表',
          sheet_names: ['KY詳細', '指示書', '確認書'],
          display_order: 2,
          is_active: true
        }
      ]
    },
    {
      report_type: 4,
      report_type_label: '各社指定帳票',
      options: [
        {
          config_id: 'RSC-030',
          option_name: '指定書式A',
          sheet_names: ['指定書式1', '指定書式2'],
          display_order: 1,
          is_active: true
        }
      ]
    }
  ]
}
