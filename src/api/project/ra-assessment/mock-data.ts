/**
 * DEV ONLY -- Mock data for ra-assessment.
 * REMOVE or tree-shake before production deployment.
 *
 * Risk score model:
 *   initial_risk_score = initial_severity + initial_probability
 *   residual_probability = MAX(1, residual_estimate + mitigation_effectiveness)
 *   residual_risk_score = residual_severity + residual_probability
 *   Rank: A >= 26, B: 23-25, C: 20-22, D <= 19
 */
import type { GetRaAssessmentResponseDTO, SaveRaAssessmentResponseDTO } from './types'

export const mockGetRaAssessmentData: GetRaAssessmentResponseDTO = { // TODO: MOCK
  ra_assessment_id: 'raa_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  is_editable: true,
  total_work_processes: 2,
  work_processes: [
    {
      work_process_id: 'wp_001',
      process_sequence: 1,
      process_name: '変電設備撤去作業',
      hazard_count: 2,
      hazards: [
        {
          // Hazard 1: 機械・設備 — 巻き込まれ
          // initial_risk_score = 10 + 10 = 20 → Rank C (20-22)
          // residual_probability = MAX(1, 10 + (-10)) = MAX(1, 0) = 1
          // residual_risk_score = 10 + 1 = 11 → Rank D (<=19)
          hazard_id: 'hz_001',
          major_category_id: 'mc_001',
          medium_category_id: 'me_003',
          minor_category_id: 'mi_015',
          hazard_factor_id: 'hf_015',
          hazard_sequence: 1,
          hazard_major: '機械・設備',
          hazard_medium: '回転体',
          hazard_minor: '巻き込まれ',
          hazard_factor: '既設ケーブル撤去時の回転部への巻き込まれ',
          mitigation_measure_id: 'sm_042',
          mitigation_method: 'カバー・囲い設置による危険源の物理的遮断',
          initial_severity: 10,
          initial_probability: 10,
          initial_risk_score: 20,
          initial_risk_rank: 'C',
          residual_severity: 10,
          residual_estimate: 10,
          mitigation_effectiveness: -10,
          residual_probability: 1,
          residual_risk_score: 11,
          residual_risk_rank: 'D'
        },
        {
          // Hazard 2: 墜落・転落 — 高所作業
          // initial_risk_score = 10 + 20 = 30 → Rank A (>=26)
          // residual_probability = MAX(1, 20 + (-20)) = MAX(1, 0) = 1
          // residual_risk_score = 10 + 1 = 11 → Rank D (<=19)
          hazard_id: 'hz_002',
          major_category_id: 'mc_002',
          medium_category_id: 'me_008',
          minor_category_id: 'mi_031',
          hazard_factor_id: 'hf_031',
          hazard_sequence: 2,
          hazard_major: '墜落・転落',
          hazard_medium: '高所作業',
          hazard_minor: '足場上作業',
          hazard_factor: '高所での作業中の転落リスク',
          mitigation_measure_id: 'sm_043',
          mitigation_method: '安全帯着用・墜落制止用器具使用',
          initial_severity: 10,
          initial_probability: 20,
          initial_risk_score: 30,
          initial_risk_rank: 'A',
          residual_severity: 10,
          residual_estimate: 20,
          mitigation_effectiveness: -20,
          residual_probability: 1,
          residual_risk_score: 11,
          residual_risk_rank: 'D'
        }
      ]
    },
    {
      work_process_id: 'wp_002',
      process_sequence: 2,
      process_name: '新設変電設備設置作業',
      hazard_count: 2,
      hazards: [
        {
          // Hazard 3: 感電 — 電気作業
          // initial_risk_score = 10 + 20 = 30 → Rank A (>=26)
          // residual_probability = MAX(1, 20 + (-10)) = MAX(1, 10) = 10
          // residual_risk_score = 10 + 10 = 20 → Rank C (20-22)
          hazard_id: 'hz_003',
          major_category_id: 'mc_003',
          medium_category_id: 'me_012',
          minor_category_id: 'mi_045',
          hazard_factor_id: 'hf_045',
          hazard_sequence: 1,
          hazard_major: '感電',
          hazard_medium: '電気作業',
          hazard_minor: '充電部接触',
          hazard_factor: '新設変電設備の接続作業時における充電部への接触',
          mitigation_measure_id: 'sm_044',
          mitigation_method: '検電確認・絶縁手袋着用・停電作業の徹底',
          initial_severity: 10,
          initial_probability: 20,
          initial_risk_score: 30,
          initial_risk_rank: 'A',
          residual_severity: 10,
          residual_estimate: 20,
          mitigation_effectiveness: -10,
          residual_probability: 10,
          residual_risk_score: 20,
          residual_risk_rank: 'C'
        },
        {
          // Hazard 4: 重量物 — 運搬作業
          // initial_risk_score = 5 + 10 = 15 → Rank D (<=19)
          // residual_probability = MAX(1, 10 + (-5)) = MAX(1, 5) = 5
          // residual_risk_score = 5 + 5 = 10 → Rank D (<=19)
          hazard_id: 'hz_004',
          major_category_id: 'mc_004',
          medium_category_id: 'me_016',
          minor_category_id: 'mi_060',
          hazard_factor_id: 'hf_060',
          hazard_sequence: 2,
          hazard_major: '重量物',
          hazard_medium: '運搬作業',
          hazard_minor: '落下・転倒',
          hazard_factor: '変電設備搬入時の重量物落下・転倒',
          mitigation_measure_id: 'sm_045',
          mitigation_method: '玉掛け資格者による作業・吊り荷下立入禁止',
          initial_severity: 5,
          initial_probability: 10,
          initial_risk_score: 15,
          initial_risk_rank: 'D',
          residual_severity: 5,
          residual_estimate: 10,
          mitigation_effectiveness: -5,
          residual_probability: 5,
          residual_risk_score: 10,
          residual_risk_rank: 'D'
        }
      ]
    }
  ]
}

export const mockSaveRaAssessmentData: SaveRaAssessmentResponseDTO = { // TODO: MOCK
  ra_assessment_id: 'raa_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  total_work_processes: 1,
  saved_at: '2026-03-04T11:50:00Z'
}
