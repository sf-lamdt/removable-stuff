export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  DELETE = 'DELETE',
  PUT = 'PUT',
  PATCH = 'PATCH'
}

export interface HttpRequest<TBody = unknown, TParams = unknown> {
  path: string
  method: HttpMethod
  params?: TParams
  data?: TBody
  headers?: Record<string, string>
  signal?: AbortSignal
}

export interface HttpResponse<TData = unknown> {
  data: TData
  status: number
  meta?: {
    page: number
    page_size: number
    total_items: number
    total_pages: number
  }
}

export interface HttpError {
  message: string
  status?: number
  raw: unknown
  __isHttpError: true
}
