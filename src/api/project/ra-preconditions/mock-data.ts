import type {
  GetRaPreconditionsResponseDTO,
  SaveRaPreconditionsResponseDTO,
} from './types'

// ==================== RA Preconditions - Get ====================

export const mockGetRaPreconditions: GetRaPreconditionsResponseDTO = {
  preconditionId: 'RPC-001',
  projectId: 'PRJ-2026-001',
  versionId: 'VER-001',
  isEditable: true,
  sections: {
    workContentPrep: '作業場所の安全確認、足場の組立、工具・資材の搬入、養生シートの敷設、作業区域の区画設置',
    workContentMain: '既設配線の撤去、新規ケーブルラック設置、高圧ケーブル敷設、分電盤の交換、接地工事、絶縁抵抗測定',
    workContentCleanup: '仮設足場の解体、廃材の分別・搬出、作業場所の清掃、養生の撤去、工具類の点検・返却',
    materialsHandled: '高圧ケーブル（CV 3×200sq）、低圧ケーブル（CVT 3×100sq）、ケーブルラック（ZA-100）、分電盤、接地銅板、絶縁テープ、PF管',
    equipmentTools: '高所作業車（10m級）、電動ドリル、圧着工具、絶縁抵抗計（メガー）、接地抵抗計、検電器、活線接近警報器、クランプメーター',
    humanConditionsCount: '1日あたり最大10名（電気工事士5名、足場工2名、作業指揮者1名、安全管理者1名、補助作業員1名）',
    humanConditionsSkills: '第一種電気工事士3名以上、足場組立作業主任者1名、高所作業車運転技能者2名、低圧電気取扱者全員、職長・安全衛生責任者1名',
    humanConditionsSurrounding: '隣接ラインは稼働中のため、作業区域と生産区域の境界にバリケード設置。フォークリフト通行あり、誘導員配置必要。',
    locationConstraints: '天井高8m、照度不足区域あり（投光器要手配）、粉塵環境（防塵マスク着用）、夏季作業のため暑熱対策必要（WBGT計設置）',
    safetyRegulations: '労働安全衛生法、電気設備技術基準、労働安全衛生規則第36条（特別教育）、高所作業車構造規格、建設業法施行令第27条',
  },
}

// ==================== RA Preconditions - Empty ====================

export const mockGetRaPreconditionsEmpty: GetRaPreconditionsResponseDTO = {
  preconditionId: 'RPC-002',
  projectId: 'PRJ-2026-002',
  versionId: 'VER-002',
  isEditable: true,
  sections: {
    workContentPrep: null,
    workContentMain: null,
    workContentCleanup: null,
    materialsHandled: null,
    equipmentTools: null,
    humanConditionsCount: null,
    humanConditionsSkills: null,
    humanConditionsSurrounding: null,
    locationConstraints: null,
    safetyRegulations: null,
  },
}

// ==================== RA Preconditions - Save ====================

export const mockSaveRaPreconditions: SaveRaPreconditionsResponseDTO = {
  preconditionId: 'RPC-001',
  projectId: 'PRJ-2026-001',
  versionId: 'VER-001',
  savedAt: '2026-03-18T11:15:00+09:00',
}
