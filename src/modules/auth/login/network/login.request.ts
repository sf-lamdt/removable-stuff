import { API_URLS } from '@/common/const/urls'
import { HttpMethod, type HttpRequest } from '@/common/network/types'
import type { LoginPayload } from '../entities/entities'

export class LoginRequest implements HttpRequest<LoginPayload> {
  method = HttpMethod.POST
  path = API_URLS.AUTH_LOGIN
  data: LoginPayload

  constructor(payload: LoginPayload) {
    this.data = payload
  }
}
