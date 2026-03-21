/**
 * DEV ONLY -- Mock repository for report-sheet-config.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { ReportSheetConfigRepository } from './repository'
import type { GetReportSheetConfigRequestDTO } from './types'
import { mockReportSheetConfigData } from './mock-data'

const createMockReportSheetConfigRepository = (): ReportSheetConfigRepository => ({
  getReportSheetConfig: async (params: GetReportSheetConfigRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here
    let reportTypes = mockReportSheetConfigData.report_types.map((rt) => ({
      ...rt,
      options: [...rt.options.map((opt) => ({ ...opt, sheet_names: [...opt.sheet_names] }))]
    }))

    if (params.report_type != null) {
      reportTypes = reportTypes.filter((rt) => rt.report_type === params.report_type)
    }

    if (params.active !== undefined) {
      reportTypes = reportTypes.map((rt) => ({
        ...rt,
        options: rt.options.filter((opt) => opt.is_active === params.active)
      }))
    }

    return { report_types: reportTypes }
  }
})

export default createMockReportSheetConfigRepository
