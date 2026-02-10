import type { UseCase } from '@/common/interface/usecase'
import type { DashboardSummary } from '../entities/entities'
import type { DashboardRepository } from '../repository/repository.interface'

const createFetchDashboardSummaryUseCase = (
  repository: DashboardRepository
): UseCase<void, DashboardSummary> => {
  const execute = async (): Promise<DashboardSummary> => {
    return repository.fetchSummary()
  }

  return { execute }
}

export default createFetchDashboardSummaryUseCase
