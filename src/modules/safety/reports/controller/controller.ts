/**
 * UI-044: Safety Reports
 * Pinia controller
 */

import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { goBackHelper } from '@/common/composables/useGoBack'
import type { SafetyReportFilters, SafetyReportData } from '../entities/entities'
import { MOCK_REPORT_DATA } from '../consts/reports.constants'

interface SafetyReportController {
  // State
  filters: Ref<SafetyReportFilters>
  reportData: Ref<SafetyReportData | null>
  isGenerating: Ref<boolean>
  isExporting: Ref<boolean>
  errors: Ref<Record<string, string>>

  // Actions
  initialize: () => void
  handleGenerateReport: () => Promise<void>
  handleExportExcel: () => Promise<void>
  handleExportPDF: () => Promise<void>
  handleBack: () => void
}

interface SafetyReportControllerDeps {}

const createSafetyReportControllerStore = (deps: SafetyReportControllerDeps = {}) =>
  defineStore('safetyReportController', (): SafetyReportController => {
    const router = useRouter()

    // State (v5.6)
    const filters = ref<SafetyReportFilters>({
      reportType: 'DAILY_WORKER_LIST',
      department: 'すべて',
      branchOffice: 'すべて', // v5.6
      status: 'すべて',
      startDate: '',
      endDate: ''
    })
    const reportData = ref<SafetyReportData | null>(null)
    const isGenerating = ref(false)
    const isExporting = ref(false)
    const errors = ref<Record<string, string>>({})

    // Actions (v5.6)
    const initialize = () => {
      // Set default date range (last 30 days)
      const today = new Date()
      const endDate: string = today.toISOString().split('T')[0]!
      const monthStart = new Date(today)
      monthStart.setMonth(today.getMonth() - 1)
      const startDate = monthStart.toISOString().split('T')[0]!

      filters.value.startDate = startDate
      filters.value.endDate = endDate
    }

    const handleGenerateReport = async () => {
      isGenerating.value = true
      errors.value = {}

      try {
        // Validate filters
        if (!filters.value.startDate || !filters.value.endDate) {
          errors.value.dateRange = '日付範囲を指定してください'
          return
        }

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500))

        reportData.value = MOCK_REPORT_DATA
      } catch (error) {
        console.error('Failed to generate report:', error)
        errors.value.general = 'レポート生成に失敗しました'
      } finally {
        isGenerating.value = false
      }
    }

    const handleExportExcel = async () => {
      alert('Exported')

      // isExporting.value = true

      // try {
      //   // Create CSV content (simple Excel-compatible format)
      //   const headers = ['安全レポート', '', '']
      //   const metadata = [
      //     '',
      //     '生成日時:',
      //     new Date().toLocaleString('ja-JP'),
      //     ''
      //   ]
      //   const period = [
      //     '期間:',
      //     `${filters.value.startDate} ~ ${filters.value.endDate}`,
      //     ''
      //   ]
      //   const empty = ['']
      //   const dataHeaders = ['項目', '値', '備考']
      //   const sampleData = [
      //     'このファイルはテンプレートです。',
      //     '必要なデータを入力してください。',
      //     ''
      //   ]

      //   // Combine all rows
      //   const csvRows = [
      //     headers.join(','),
      //     metadata.join(','),
      //     period.join(','),
      //     empty.join(','),
      //     dataHeaders.join(','),
      //     sampleData.join(',')
      //   ]

      //   const csvContent = csvRows.join('\n')

      //   // Add BOM for Japanese characters
      //   const BOM = '\uFEFF'
      //   const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' })

      //   // Generate filename with timestamp
      //   const timestamp = new Date().toISOString().slice(0, 10)
      //   const filename = `安全レポート_${timestamp}.csv`

      //   // Create download link
      //   const link = document.createElement('a')
      //   const url = URL.createObjectURL(blob)
      //   link.href = url
      //   link.download = filename
      //   link.style.display = 'none'

      //   // Trigger download
      //   document.body.appendChild(link)
      //   link.click()

      //   // Cleanup
      //   document.body.removeChild(link)
      //   URL.revokeObjectURL(url)

      //   alert('Excelファイル（CSV形式）をダウンロードしました')
      // } catch (error) {
      //   console.error('Failed to export Excel:', error)
      //   alert('Excelエクスポートに失敗しました')
      // } finally {
      //   isExporting.value = false
      // }
    }

    const handleExportPDF = async () => {
      alert('Exported')

      //       isExporting.value = true

      //       try {
      //         // Create minimal PDF structure (PDF 1.4)
      //         const timestamp = new Date().toLocaleString('ja-JP')
      //         const period = `${filters.value.startDate} ~ ${filters.value.endDate}`

      //         // Minimal valid PDF with basic text
      //         const pdfContent = `%PDF-1.4
      // 1 0 obj
      // <<
      // /Type /Catalog
      // /Pages 2 0 R
      // >>
      // endobj
      // 2 0 obj
      // <<
      // /Type /Pages
      // /Kids [3 0 R]
      // /Count 1
      // >>
      // endobj
      // 3 0 obj
      // <<
      // /Type /Page
      // /Parent 2 0 R
      // /MediaBox [0 0 612 792]
      // /Contents 4 0 R
      // /Resources <<
      // /Font <<
      // /F1 5 0 R
      // >>
      // >>
      // >>
      // endobj
      // 4 0 obj
      // <<
      // /Length 200
      // >>
      // stream
      // BT
      // /F1 16 Tf
      // 50 750 Td
      // (Safety Report) Tj
      // 0 -30 Td
      // /F1 12 Tf
      // (Generated: ${timestamp}) Tj
      // 0 -20 Td
      // (Period: ${period}) Tj
      // 0 -30 Td
      // /F1 10 Tf
      // (This is a template file.) Tj
      // ET
      // endstream
      // endobj
      // 5 0 obj
      // <<
      // /Type /Font
      // /Subtype /Type1
      // /BaseFont /Helvetica
      // >>
      // endobj
      // xref
      // 0 6
      // 0000000000 65535 f
      // 0000000009 00000 n
      // 0000000058 00000 n
      // 0000000115 00000 n
      // 0000000274 00000 n
      // 0000000524 00000 n
      // trailer
      // <<
      // /Size 6
      // /Root 1 0 R
      // >>
      // startxref
      // 602
      // %%EOF`

      //         const blob = new Blob([pdfContent], { type: 'application/pdf' })

      //         // Generate filename with timestamp
      //         const filetimestamp = new Date().toISOString().slice(0, 10)
      //         const filename = `安全レポート_${filetimestamp}.pdf`

      //         // Create download link
      //         const link = document.createElement('a')
      //         const url = URL.createObjectURL(blob)
      //         link.href = url
      //         link.download = filename
      //         link.style.display = 'none'

      //         // Trigger download
      //         document.body.appendChild(link)
      //         link.click()

      //         // Cleanup
      //         document.body.removeChild(link)
      //         URL.revokeObjectURL(url)

      //         alert('PDFファイルをダウンロードしました')
      //       } catch (error) {
      //         console.error('Failed to export PDF:', error)
      //         alert('PDFエクスポートに失敗しました')
      //       } finally {
      //         isExporting.value = false
      //       }
    }

    const handleBack = () => {
      goBackHelper(router, ROUTE_NAMES.DASHBOARD)
    }

    return {
      filters,
      reportData,
      isGenerating,
      isExporting,
      errors,
      initialize,
      handleGenerateReport,
      handleExportExcel,
      handleExportPDF,
      handleBack
    }
  })

export const useSafetyReportController = createSafetyReportControllerStore()
export const createSafetyReportControllerWithDeps = createSafetyReportControllerStore
