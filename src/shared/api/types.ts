export type ResponseType<T> = {
  data: T
  page: number
  limit: number
  total: number
}
