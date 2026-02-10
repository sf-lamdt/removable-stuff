export type ImportType = 'RA_PRECONDITION' | 'RA_MASTER' | 'USER_BULK'

export type PreviewResult = 'OK' | 'NG'

export interface PreviewRow {
  rowNo: number
  field: string
  value: string
  result: PreviewResult
  message: string
}

export interface ImportSummary {
  added: number
  updated: number
  errors: number
}
