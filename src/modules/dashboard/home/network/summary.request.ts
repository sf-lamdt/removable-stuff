import { HttpMethod, type HttpRequest } from '@/common/network/types'

export class DashboardSummaryRequest implements HttpRequest<null> {
  method = HttpMethod.GET
  path: string

  constructor(path: string) {
    this.path = path
  }
}
