/**
 * DEV ONLY -- Mock data for ra-preconditions.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetRaPreconditionsResponseDTO, SaveRaPreconditionsResponseDTO } from './types'

export const mockGetRaPreconditionsData: GetRaPreconditionsResponseDTO = { // TODO: MOCK
  precondition_id: 'pre_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  is_editable: true,
  sections: {
    work_content_prep: '作業区画養生\n資材搬入\n工具確認\n',
    work_content_main: '既設ケーブル撤去\n新設ケーブル敷設\n接続作業\n',
    work_content_cleanup: '後片付け\n廃材処理\n',
    materials_handled: '電線（CV3.5sq）\nジョイントボックス\nケーブルトレー\n',
    equipment_tools: '工具セット\n絶縁テスター\n高所作業車\n',
    human_conditions_count: '8名\n',
    human_conditions_skills: '電気工事士資格必須\n高所作業者要資格\n',
    human_conditions_surrounding: null,
    location_constraints: '屋内作業\n停電区間内\n',
    safety_regulations: '感電防止対策必須\nKY実施義務\n'
  }
}

export const mockSaveRaPreconditionsData: SaveRaPreconditionsResponseDTO = { // TODO: MOCK
  precondition_id: 'pre_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  saved_at: '2026-03-04T11:20:00Z'
}
