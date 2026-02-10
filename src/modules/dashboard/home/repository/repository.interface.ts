import type { DashboardData, DashboardSummary } from '../entities/entities'

export interface DashboardRepository {
  fetchNow: () => Promise<DashboardData>
  fetchSummary: () => Promise<DashboardSummary>
}
