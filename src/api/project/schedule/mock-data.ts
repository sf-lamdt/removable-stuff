/**
 * DEV ONLY -- Mock data for schedule.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetScheduleResponseDTO, SaveScheduleResponseDTO } from './types'

export const mockGetScheduleData: GetScheduleResponseDTO = { // TODO: MOCK
  project_id: 'PRJ-2025-00001',
  project_code: '25-00001',
  project_status: 'AWAITING_SUBMISSION',
  version_id: 'VER-2025-00001-02',
  version_number: 2,
  is_editable: true,
  schedule_id: 'SCH-2025-00001-02',
  project_start_date: '2025-06-01',
  project_end_date: '2025-09-30',
  tasks: [
    {
      schedule_detail_id: 'DET-001',
      task_name: '仮設工事',
      start_date: '2025-06-01',
      end_date: '2025-06-15',
      workdate_count: 11,
      personnel_count: 5,
      task_sequence: 1,
      date_overrides: []
    },
    {
      schedule_detail_id: 'DET-002',
      task_name: '変電設備撤去',
      start_date: '2025-06-16',
      end_date: '2025-07-31',
      workdate_count: 32,
      personnel_count: 8,
      task_sequence: 2,
      date_overrides: []
    },
    {
      schedule_detail_id: 'DET-003',
      task_name: '新設変電設備設置',
      start_date: '2025-08-01',
      end_date: '2025-09-15',
      workdate_count: 33,
      personnel_count: 10,
      task_sequence: 3,
      date_overrides: []
    }
  ],
  daily_totals: [
    { date: '2025-06-01', total_personnel: 5 },
    { date: '2025-06-02', total_personnel: 5 }
  ]
}

export const mockSaveScheduleData: SaveScheduleResponseDTO = { // TODO: MOCK
  schedule_id: 'sch_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  task_count: 4,
  saved_at: '2026-03-04T10:45:00Z'
}
