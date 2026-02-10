import type { UseCase } from '@/common/interface/usecase'
import type { DashboardData } from '../entities/entities'
import type { DashboardRepository } from '../repository/repository.interface'

const createFetchDashboardUseCase = (
  repository: DashboardRepository
): UseCase<void, DashboardData> => {
  const execute = async (): Promise<DashboardData> => {
    return repository.fetchNow()
  }

  return { execute }
}

export default createFetchDashboardUseCase
