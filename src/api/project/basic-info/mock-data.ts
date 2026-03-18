import type { GetBasicInfoResponseDTO, SaveBasicInfoResponseDTO } from './types'

// ==================== Basic Info - Get ====================

export const mockGetBasicInfo: GetBasicInfoResponseDTO = {
  basicInfoId: 'BI-001',
  projectId: 'PRJ-2026-001',
  projectCode: 'MD-2026-0042',
  projectStatus: 'DRAFT',
  versionId: 'VER-001',
  versionNumber: 1,
  isBaseline: false,
  isEditable: true,
  section1_1: {
    cpicId: 'USR-CPIC-001',
    cpicName: '鈴木一郎',
    cpicTel: '03-1234-5678',
    cpicDeptCode: 'SEC01',
    cpicDeptName: '工事安全推進課',
    cmId: 'USR-CM-001',
    cmName: '山本花子',
    cmTel: '03-2345-6789',
  },
  section1_2: {
    clientOrderNumber: 'CLO-2026-0088',
    projectName: '名古屋工場 電気設備改修工事',
    projectStartDate: '2026-04-01',
    projectEndDate: '2026-06-30',
  },
  section1_3: {
    salesId: 'USR-SALES-001',
    salesName: '高橋次郎',
    workLocationId: 'WL-001',
    workLocationCompanyCode: 'COMP-001',
    workLocationCompanyName: 'トヨタ自動車株式会社',
    clientDeptName: '施設管理部',
    clientContactName: '佐々木健太',
    clientContactTel: '052-111-2222',
  },
  section1_4: {
    contractType: 'SUBCONTRACT',
    orderingCompanyId: 'ORD-001',
    orderingCompanyName: '株式会社大林組',
    constructionParentOrderNumber: 'PO-2026-0055',
  },
  section1_5: {
    contractAmount: 15000000,
  },
  section1_6: {
    workLocationFactory: '名古屋第二工場',
    workLocationAddress: '愛知県名古屋市中区栄3-1-1',
    workLocationBuilding: 'A棟',
    workLocationPillarNumber: 'P-12〜P-18',
    siteDeptName: '設備保全課',
    siteContactName: '伊藤正志',
    siteContactTel: '052-333-4444',
  },
  section1_7: {
    contractorId: 'CTR-001',
    constructionCompanyName: '明治電気工業株式会社',
    constructionContactName: '小林勇太',
    constructionContactTel: '03-5555-6666',
    constructionSafetyManager: '中村義男',
    constructionSafetyManagerMobile: '090-1234-5678',
  },
  section1_8: {
    laborInsuranceWorkTypeId: 'LIT-001',
    laborInsuranceWorkTypeName: '電気工事業',
  },
  section1_9: {
    emergencyContactSetting: 'REQUIRED',
    workerRosterSetting: 'REQUIRED',
    workInstructionKymSetting: 'REQUIRED',
    companyDesignatedForms: 'OPTIONAL',
  },
  section1_10: {
    riskFlags: [
      { categoryCode: 'HEIGHT', categoryName: '高所作業', isApplicable: true },
      { categoryCode: 'ELECTRICITY', categoryName: '電気作業', isApplicable: true },
      { categoryCode: 'HEAVY_EQUIPMENT', categoryName: '重機使用', isApplicable: false },
      { categoryCode: 'CONFINED_SPACE', categoryName: '閉所作業', isApplicable: false },
      { categoryCode: 'CHEMICAL', categoryName: '化学物質取扱', isApplicable: false },
    ],
  },
}

// ==================== Basic Info - Save ====================

export const mockSaveBasicInfo: SaveBasicInfoResponseDTO = {
  basicInfoId: 'BI-001',
  projectId: 'PRJ-2026-001',
  versionId: 'VER-001',
  savedAt: '2026-03-18T10:30:00+09:00',
}
