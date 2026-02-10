/**
 * UI-047: Safety Analytics
 * Constants
 */

export interface DivisionOption {
  code: string
  name: string
}

export interface DepartmentOption {
  code: string
  name: string
  divisionCode: string
}

export const DIVISIONS: DivisionOption[] = [
  { code: 'ENG', name: 'エンジニアリング事業本部' },
  { code: 'SALES1', name: '第1営業本部' },
  { code: 'SALES2', name: '第2営業部' },
  { code: 'SALES3', name: '第3営業本部' },
  { code: 'SALES4', name: '第4営業本部' },
  { code: 'SALES5', name: '第5営業本部' },
  { code: 'SOLUTION', name: 'ソリューション事業本部' }
]

export const DEPARTMENTS: DepartmentOption[] = [
  // エンジニアリング事業本部
  { code: 'ENG_SALES', name: '営業部', divisionCode: 'ENG' },
  { code: 'ENG_ENERGY', name: 'エネルギー事業推進部', divisionCode: 'ENG' },
  { code: 'ENG_SALES1', name: '第1営業部', divisionCode: 'ENG' },
  { code: 'ENG_SALES2', name: '第2営業部', divisionCode: 'ENG' },
  { code: 'ENG_SALES3', name: '第3営業部', divisionCode: 'ENG' },
  { code: 'ENG_TOYOHASHI', name: '豊橋営業所', divisionCode: 'ENG' },
  { code: 'ENG_HQ', name: '本社営業部', divisionCode: 'ENG' },
  { code: 'ENG_YOKKAICHI', name: '四日市営業所', divisionCode: 'ENG' },
  { code: 'ENG_SPECIAL', name: '特約営業部', divisionCode: 'ENG' },
  // 第1営業本部
  { code: 'SALES1_DEVICE1', name: '第1産機デバイス営業部', divisionCode: 'SALES1' },
  { code: 'SALES1_DEVICE2', name: '第2産機デバイス営業部', divisionCode: 'SALES1' },
  { code: 'SALES1_TOKYO', name: '東京営業部', divisionCode: 'SALES1' },
  { code: 'SALES1_WEST_TOKYO', name: '西東京営業所', divisionCode: 'SALES1' },
  // 第2営業部
  { code: 'SALES2_EAST', name: '東日本営業部', divisionCode: 'SALES2' },
  // 第3営業本部
  { code: 'SALES3_OSAKA', name: '大阪営業部', divisionCode: 'SALES3' },
  { code: 'SALES3_FUKUOKA', name: '福岡営業所', divisionCode: 'SALES3' },
  // ソリューション事業本部
  { code: 'SOL_CONTROL', name: '制御システム部', divisionCode: 'SOLUTION' },
  { code: 'SOL_MEASURE', name: '計測システム部', divisionCode: 'SOLUTION' },
  { code: 'SOL_LOGISTICS', name: 'ロジスティクスソリューション部', divisionCode: 'SOLUTION' },
  { code: 'SOL_MOBILITY', name: 'モビリティーソリューション部', divisionCode: 'SOLUTION' },
  { code: 'SOL_IMPLEMENT', name: '実装システム部', divisionCode: 'SOLUTION' }
]

export const TABLE_HEADERS = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '工事責任者', key: 'manager' },
  { title: '部署', key: 'department' },
  { title: '完了予定日', key: 'plannedCompletionDate' },
  { title: '超過日数', key: 'daysOverdue' },
  { title: '区分', key: 'category' }
]

export const CHART_COLORS = {
  raMeeting: {
    conducted: '#4caf50', // Green
    notConductedBeforeStart: '#ffc107', // Yellow
    notConductedAfterStart: '#f44336' // Red
  },
  completion: {
    completed: '#4caf50', // Green
    onSchedule: '#9e9e9e', // Gray
    overdue: '#ff9800', // Orange/Yellow
    overdue3Months: '#f44336' // Red
  }
}
