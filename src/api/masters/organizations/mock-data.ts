/**
 * DEV ONLY -- Mock data for organizations.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetOrganizationsResponseDTO } from './types'

export const mockOrganizationsData: GetOrganizationsResponseDTO = { // TODO: MOCK
  items: [
    {
      org_id: 'uuid-org-root',
      dept_code: 'MEIJI',
      dept_name: '明治電機工業株式会社',
      parent_dept_code: null,
      dept_level: 1,
      path: '/MEIJI/',
      depth: 0,
      is_active: true
    },
    {
      org_id: 'uuid-org-div01',
      dept_code: 'DIV01',
      dept_name: 'エンジニアリング事業本部',
      parent_dept_code: 'MEIJI',
      dept_level: 2,
      path: '/MEIJI/DIV01/',
      depth: 1,
      is_active: true
    },
    {
      org_id: 'uuid-org-div02',
      dept_code: 'DIV02',
      dept_name: 'ソリューション事業本部',
      parent_dept_code: 'MEIJI',
      dept_level: 2,
      path: '/MEIJI/DIV02/',
      depth: 1,
      is_active: true
    },
    {
      org_id: 'uuid-org-dept01',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部',
      parent_dept_code: 'DIV01',
      dept_level: 3,
      path: '/MEIJI/DIV01/DEPT01/',
      depth: 2,
      is_active: true
    },
    {
      org_id: 'uuid-org-dept02',
      dept_code: 'DEPT02',
      dept_name: '東京第2営業部',
      parent_dept_code: 'DIV01',
      dept_level: 3,
      path: '/MEIJI/DIV01/DEPT02/',
      depth: 2,
      is_active: true
    },
    {
      org_id: 'uuid-org-dept03',
      dept_code: 'DEPT03',
      dept_name: '名古屋営業部',
      parent_dept_code: 'DIV01',
      dept_level: 3,
      path: '/MEIJI/DIV01/DEPT03/',
      depth: 2,
      is_active: true
    },
    {
      org_id: 'uuid-org-dept04',
      dept_code: 'DEPT04',
      dept_name: '大阪営業部',
      parent_dept_code: 'DIV02',
      dept_level: 3,
      path: '/MEIJI/DIV02/DEPT04/',
      depth: 2,
      is_active: true
    },
    {
      org_id: 'uuid-org-sec01',
      dept_code: 'SEC01',
      dept_name: '第1課',
      parent_dept_code: 'DEPT01',
      dept_level: 4,
      path: '/MEIJI/DIV01/DEPT01/SEC01/',
      depth: 3,
      is_active: true
    },
    {
      org_id: 'uuid-org-sec02',
      dept_code: 'SEC02',
      dept_name: '第2課',
      parent_dept_code: 'DEPT01',
      dept_level: 4,
      path: '/MEIJI/DIV01/DEPT01/SEC02/',
      depth: 3,
      is_active: true
    },
    {
      org_id: 'uuid-org-sec03',
      dept_code: 'SEC03',
      dept_name: '第1課',
      parent_dept_code: 'DEPT02',
      dept_level: 4,
      path: '/MEIJI/DIV01/DEPT02/SEC03/',
      depth: 3,
      is_active: true
    },
    {
      org_id: 'uuid-org-sec04',
      dept_code: 'SEC04',
      dept_name: '施工管理課',
      parent_dept_code: 'DEPT03',
      dept_level: 4,
      path: '/MEIJI/DIV01/DEPT03/SEC04/',
      depth: 3,
      is_active: true
    },
    {
      org_id: 'uuid-org-sec05',
      dept_code: 'SEC05',
      dept_name: '安全管理課',
      parent_dept_code: 'DEPT03',
      dept_level: 4,
      path: '/MEIJI/DIV01/DEPT03/SEC05/',
      depth: 3,
      is_active: true
    }
  ],
  total: 12
}
