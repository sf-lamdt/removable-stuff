import { API_URLS } from '@/common/const/urls'
import { HttpMethod, type HttpRequest } from '@/common/network/types'
import type { ForgotPasswordPayload } from '../entities/entities'

export class ForgotPasswordRequest implements HttpRequest<ForgotPasswordPayload> {
  method = HttpMethod.POST
  path = API_URLS.AUTH_FORGOT_PASSWORD
  data: ForgotPasswordPayload

  constructor(payload: ForgotPasswordPayload) {
    this.data = payload
  }
}
