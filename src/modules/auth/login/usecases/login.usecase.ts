import { STORAGE_KEYS } from '@/common/const/constants'
import type { UseCase } from '@/common/interface/usecase'
import { useUserStore } from '@/stores/user'
import type { User } from '@/common/entities/user.entities'
import type { LoginPayload, LoginResponse } from '../entities/entities'
import type { LoginRepository } from '../repository/repository.interface'

const createLoginUseCase = (loginRepository: LoginRepository): UseCase<LoginPayload, User> => {
  const userStore = useUserStore()

  const execute = async (params: LoginPayload): Promise<User> => {
    const response: LoginResponse = await loginRepository.login(params)

    const user: User = {
      id: response.id,
      email: response.email,
      fullName: response.fullName,
      roles: response.roles,
      phone: response.phone
    }

    userStore.setUserData(user)
    localStorage.setItem(STORAGE_KEYS.TOKEN, response.token)

    return user
  }

  return { execute }
}

export default createLoginUseCase
