import type {
  ValidateImportResponseDTO,
  ConfirmImportResponseDTO,
} from './types'

export const mockValidateImportResponse: ValidateImportResponseDTO = {
  uploadSessionId: 'session-import-001',
  summary: {
    addCount: 8,
    updateCount: 3,
    errorCount: 1,
  },
  errors: [
    {
      row: 7,
      field: 'majorCategory',
      message: '大分類が存在しません',
    },
  ],
  preview: {
    hazards: [
      {
        row: 1,
        majorCategory: '墜落・転落',
        mediumCategory: '足場',
        minorCategory: '足場からの墜落',
        hazardFactor: '安全帯未使用での高所作業',
      },
      {
        row: 2,
        majorCategory: '墜落・転落',
        mediumCategory: 'はしご',
        minorCategory: 'はしごからの転落',
        hazardFactor: '不安定なはしご設置',
      },
      {
        row: 3,
        majorCategory: '感電',
        mediumCategory: '活線作業',
        minorCategory: '充電部接触',
        hazardFactor: '絶縁手袋未着用での作業',
      },
      {
        row: 4,
        majorCategory: '感電',
        mediumCategory: '漏電',
        minorCategory: '漏電による感電',
        hazardFactor: '漏電遮断器未設置',
      },
      {
        row: 5,
        majorCategory: '挟まれ・巻き込まれ',
        mediumCategory: '回転機械',
        minorCategory: '回転部への巻き込まれ',
        hazardFactor: '防護カバー未設置の回転機械操作',
      },
    ],
    measures: [
      {
        row: 1,
        majorCategory: '墜落・転落',
        mediumCategory: '足場',
        minorCategory: '足場からの墜落',
        measureName: 'フルハーネス型安全帯の使用',
        effectiveness: 4,
      },
      {
        row: 2,
        majorCategory: '墜落・転落',
        mediumCategory: 'はしご',
        minorCategory: 'はしごからの転落',
        measureName: 'はしご固定金具の使用',
        effectiveness: 3,
      },
      {
        row: 3,
        majorCategory: '感電',
        mediumCategory: '活線作業',
        minorCategory: '充電部接触',
        measureName: '絶縁手袋・絶縁工具の使用',
        effectiveness: 5,
      },
      {
        row: 4,
        majorCategory: '感電',
        mediumCategory: '漏電',
        minorCategory: '漏電による感電',
        measureName: '漏電遮断器の設置確認',
        effectiveness: 4,
      },
      {
        row: 5,
        majorCategory: '挟まれ・巻き込まれ',
        mediumCategory: '回転機械',
        minorCategory: '回転部への巻き込まれ',
        measureName: '防護カバーの設置・点検',
        effectiveness: 4,
      },
    ],
  },
}

export const mockConfirmImportResponse: ConfirmImportResponseDTO = {
  importedCount: 11,
  addCount: 8,
  updateCount: 3,
}
