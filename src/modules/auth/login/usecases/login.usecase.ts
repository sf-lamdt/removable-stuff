import { STORAGE_KEYS } from '@/common/const/constants'
import type { UseCase } from '@/common/interface/usecase'
import { useUserStore, type User } from '@/stores/user'
import type { LoginPayload } from '../entities/entities'
import type { LoginRepository } from '../repository/repository.interface'

const createLoginUseCase = (loginRepository: LoginRepository): UseCase<LoginPayload, any> => {
  const userStore = useUserStore()

  const execute = async (params: LoginPayload): Promise<any> => {
    const response = await loginRepository.login(params)

    userStore.setUserData(response)

    localStorage.setItem(STORAGE_KEYS.TOKEN, response.token)
  }

  return { execute }
}

export default createLoginUseCase
