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
}

export interface HttpError {
  message: string
  status?: number
  raw: unknown
  __isHttpError: true
}
