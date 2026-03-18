import type { GetReportSheetConfigResponseDTO } from './types'

export const mockGetReportSheetConfigResponse: GetReportSheetConfigResponseDTO = {
  reportTypes: [
    {
      reportType: 1,
      reportTypeLabel: '安全衛生日誌',
      options: [
        {
          configId: 'rsc-001',
          optionName: '標準フォーマット',
          sheetNames: ['日誌表紙', '作業内容', '安全確認事項'],
          displayOrder: 1,
          isActive: true,
        },
        {
          configId: 'rsc-002',
          optionName: '簡易フォーマット',
          sheetNames: ['日誌（簡易）'],
          displayOrder: 2,
          isActive: true,
        },
      ],
    },
    {
      reportType: 2,
      reportTypeLabel: 'リスクアセスメント報告書',
      options: [
        {
          configId: 'rsc-003',
          optionName: 'RA標準',
          sheetNames: ['RA表紙', '危険源一覧', 'リスク評価', '対策計画'],
          displayOrder: 1,
          isActive: true,
        },
        {
          configId: 'rsc-004',
          optionName: 'RA簡易',
          sheetNames: ['RA（簡易）'],
          displayOrder: 2,
          isActive: true,
        },
        {
          configId: 'rsc-005',
          optionName: 'RA詳細（KY活動含む）',
          sheetNames: ['RA表紙', '危険源一覧', 'リスク評価', '対策計画', 'KY活動記録'],
          displayOrder: 3,
          isActive: false,
        },
      ],
    },
    {
      reportType: 3,
      reportTypeLabel: '作業手順書',
      options: [
        {
          configId: 'rsc-006',
          optionName: '電気工事用',
          sheetNames: ['手順書表紙', '作業手順', '安全対策'],
          displayOrder: 1,
          isActive: true,
        },
        {
          configId: 'rsc-007',
          optionName: '機械設備用',
          sheetNames: ['手順書表紙', '作業手順', '安全対策', '機械操作手順'],
          displayOrder: 2,
          isActive: true,
        },
      ],
    },
  ],
}
