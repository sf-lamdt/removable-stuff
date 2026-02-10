import { ROLE_CODES } from '@/common/const/constants'
import type { ImportType } from '../entities/entities'

export const importTypeOptions: Array<{ title: string; value: ImportType; role: string[] }> = [
  {
    title: 'RA前提条件表インポート',
    value: 'RA_PRECONDITION',
    role: [
      ROLE_CODES.CONSTRUCTION_MANAGER,
      ROLE_CODES.APPROVER,
      ROLE_CODES.OFFICER,
      ROLE_CODES.ADMINISTRATOR
    ]
  },
  {
    title: '客先指定RAアップロード',
    value: 'RA_MASTER',
    role: [
      ROLE_CODES.CONSTRUCTION_MANAGER,
      ROLE_CODES.APPROVER,
      ROLE_CODES.OFFICER,
      ROLE_CODES.ADMINISTRATOR
    ]
  },
  {
    title: 'RAマスタインポート',
    value: 'USER_BULK',
    role: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR]
  }
]

export const previewHeaders = [
  { title: '行', key: 'rowNo' },
  { title: '項目', key: 'field' },
  { title: '値', key: 'value' },
  { title: '結果', key: 'result' },
  { title: 'メッセージ', key: 'message' }
] as const
