/**
 * MOCK DATA — Form Entry (P-08-01)
 *
 * Mock data for autocomplete suggestion results.
 * Used when API is not yet implemented or in development mode.
 */

import type { AutocompleteSuggestion } from '../entities/entities'

// ==================== Client / Customer ====================

export const MOCK_CLIENT_SUGGESTIONS: AutocompleteSuggestion[] = [
  { label: '株式会社山田建設', value: 'client_001', meta: { address: '東京都渋谷区1-1-1', phone: '03-1234-5678' } },
  { label: '佐藤重工株式会社', value: 'client_002', meta: { address: '神奈川県横浜市中区2-2-2', phone: '045-2345-6789' } },
  { label: '高橋電気工業所', value: 'client_003', meta: { address: '大阪府大阪市北区3-3-3', phone: '06-3456-7890' } },
  { label: '伊藤建設工業', value: 'client_004', meta: { address: '愛知県名古屋市中区4-4-4', phone: '052-4567-8901' } },
  { label: '渡辺造船株式会社', value: 'client_005', meta: { address: '兵庫県神戸市中央区5-5-5', phone: '078-5678-9012' } }
]

// ==================== Construction Manager (CM) ====================

export const MOCK_CM_SUGGESTIONS: AutocompleteSuggestion[] = [
  { label: '田中 一郎', value: 'cm_001', meta: { dept: '東京支社', email: 'tanaka@company.co.jp', phone: '03-1111-1111' } },
  { label: '鈴木 二郎', value: 'cm_002', meta: { dept: '大阪支社', email: 'suzuki@company.co.jp', phone: '06-2222-2222' } },
  { label: '山本 三郎', value: 'cm_003', meta: { dept: '名古屋支社', email: 'yamamoto@company.co.jp', phone: '052-3333-3333' } },
  { label: '中村 四郎', value: 'cm_004', meta: { dept: '神戸支社', email: 'nakamura@company.co.jp', phone: '078-4444-4444' } },
  { label: '小林 五郎', value: 'cm_005', meta: { dept: '東京支社', email: 'kobayashi@company.co.jp', phone: '03-5555-5555' } }
]

// ==================== Location ====================

export const MOCK_LOCATION_SUGGESTIONS: AutocompleteSuggestion[] = [
  { label: '東京本店', value: 'loc_001', meta: { address: '東京都千代田区千代田1-1', phone: '03-0000-0001' } },
  { label: '大阪支社', value: 'loc_002', meta: { address: '大阪府大阪市北区梅田2-2', phone: '06-0000-0002' } },
  { label: '名古屋支社', value: 'loc_003', meta: { address: '愛知県名古屋市中区栄3-3', phone: '052-0000-0003' } },
  { label: '神戸支社', value: 'loc_004', meta: { address: '兵庫県神戸市中央区三宮4-4', phone: '078-0000-0004' } },
  { label: '福岡支社', value: 'loc_005', meta: { address: '福岡県福岡市博多区博多站前5-5', phone: '092-0000-0005' } }
]

// ==================== Department ====================

export const MOCK_DEPARTMENT_SUGGESTIONS: AutocompleteSuggestion[] = [
  { label: '建設部', value: 'dept_001' },
  { label: '電気部', value: 'dept_002' },
  { label: '管工部', value: 'dept_003' },
  { label: '営業部', value: 'dept_004' },
  { label: '総務部', value: 'dept_005' }
]

// ==================== Mock Search Function ====================

export type SearchApiId = 'client' | 'cm' | 'location' | 'department'

const MOCK_DATA_MAP: Record<SearchApiId, AutocompleteSuggestion[]> = {
  client: MOCK_CLIENT_SUGGESTIONS,
  cm: MOCK_CM_SUGGESTIONS,
  location: MOCK_LOCATION_SUGGESTIONS,
  department: MOCK_DEPARTMENT_SUGGESTIONS
}

/**
 * Mock autocomplete search function.
 * Filters by label containing the query (case-insensitive).
 */
export function mockAutocompleteSearch(
  apiId: SearchApiId,
  query: string,
  maxResults: number = 10
): AutocompleteSuggestion[] {
  const data = MOCK_DATA_MAP[apiId] ?? []
  const lowerQuery = query.toLowerCase()

  return data
    .filter((item) => item.label.toLowerCase().includes(lowerQuery))
    .slice(0, maxResults)
}
