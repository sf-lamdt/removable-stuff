import type { GetScheduleResponseDTO, SaveScheduleResponseDTO } from './types'

// ==================== Schedule - Get ====================

export const mockGetSchedule: GetScheduleResponseDTO = {
  projectId: 'PRJ-2026-001',
  projectCode: 'MD-2026-0042',
  projectStatus: 'DRAFT',
  versionId: 'VER-001',
  versionNumber: 1,
  isEditable: true,
  scheduleId: 'SCH-001',
  projectStartDate: '2026-04-01',
  projectEndDate: '2026-06-30',
  tasks: [
    {
      scheduleDetailId: 'SD-001',
      taskName: '足場設置',
      startDate: '2026-04-01',
      endDate: '2026-04-05',
      workdateCount: 4,
      personnelCount: 5,
      taskSequence: 1,
      dateOverrides: [
        { workDate: '2026-04-03', dailyPersonnelCount: 7 },
      ],
    },
    {
      scheduleDetailId: 'SD-002',
      taskName: '配線工事',
      startDate: '2026-04-07',
      endDate: '2026-05-15',
      workdateCount: 28,
      personnelCount: 8,
      taskSequence: 2,
      dateOverrides: [
        { workDate: '2026-04-14', dailyPersonnelCount: 10 },
        { workDate: '2026-05-01', dailyPersonnelCount: 6 },
      ],
    },
    {
      scheduleDetailId: 'SD-003',
      taskName: '機器取付',
      startDate: '2026-05-01',
      endDate: '2026-05-31',
      workdateCount: 21,
      personnelCount: 6,
      taskSequence: 3,
      dateOverrides: [],
    },
    {
      scheduleDetailId: 'SD-004',
      taskName: '試運転',
      startDate: '2026-06-01',
      endDate: '2026-06-20',
      workdateCount: 14,
      personnelCount: 4,
      taskSequence: 4,
      dateOverrides: [
        { workDate: '2026-06-15', dailyPersonnelCount: 6 },
      ],
    },
    {
      scheduleDetailId: 'SD-005',
      taskName: '片付け',
      startDate: '2026-06-22',
      endDate: '2026-06-30',
      workdateCount: 6,
      personnelCount: 3,
      taskSequence: 5,
      dateOverrides: [],
    },
  ],
  dailyTotals: [
    { date: '2026-04-01', totalPersonnel: 5 },
    { date: '2026-04-02', totalPersonnel: 5 },
    { date: '2026-04-03', totalPersonnel: 7 },
    { date: '2026-04-04', totalPersonnel: 5 },
    { date: '2026-04-07', totalPersonnel: 8 },
    { date: '2026-04-14', totalPersonnel: 10 },
    { date: '2026-05-01', totalPersonnel: 12 },
    { date: '2026-05-15', totalPersonnel: 6 },
    { date: '2026-06-01', totalPersonnel: 4 },
    { date: '2026-06-15', totalPersonnel: 6 },
    { date: '2026-06-22', totalPersonnel: 3 },
    { date: '2026-06-30', totalPersonnel: 3 },
  ],
}

// ==================== Schedule - Save ====================

export const mockSaveSchedule: SaveScheduleResponseDTO = {
  scheduleId: 'SCH-001',
  projectId: 'PRJ-2026-001',
  versionId: 'VER-001',
  taskCount: 5,
  savedAt: '2026-03-18T10:35:00+09:00',
}
