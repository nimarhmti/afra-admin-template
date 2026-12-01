export type Primitive = string | number | boolean
export type QueryValue = Primitive | Primitive[] | null | undefined
export type QueryParams = Record<string, QueryValue>

export interface RequestConfig<TBody = unknown> {
  params?: QueryParams
  body?: TBody
  headers?: HeadersInit
  cache?: RequestCache
}

// API Schema Types

export type ApiResponse<T> = {
  Success: boolean
  Items: T
}

export type ApiError = {
  code: number
  msg: string
}

export type PaginatedItems<T> = {
  paginate: {
    total: number
    take: number
    skip: number
  }
  results: T[]
}

export type ApiArrayResponse<T> = ApiResponse<T[]>
export type ApiPaginatedResponse<T> = ApiResponse<PaginatedItems<T>>
export type ApiItemResponse<T> = ApiResponse<T>
export type ApiErrorResponse = ApiResponse<ApiError>

export class ApiException extends Error {
  public readonly code: number
  public readonly msg: string

  constructor(error: ApiError) {
    super(error.msg)
    this.code = error.code
    this.msg = error.msg
  }
}

// P2P API response types

export interface SuccessResponse<T = unknown> {
  success: true
  statusCode: number
  path: string
  result: T
}

export interface ErrorResponse {
  success: false
  error: {
    code: string
    message: string
    meta?: unknown
  }
}

export class P2PApiException extends Error {
  public readonly code: string
  public readonly meta?: unknown

  constructor(error: ErrorResponse['error']) {
    super(error.message)

    this.name = 'P2PApiException'
    this.code = error.code
    this.meta = error.meta
  }
}
