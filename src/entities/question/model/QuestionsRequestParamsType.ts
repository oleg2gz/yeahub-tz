export type QuestionsRequestParamsType = {
  page?: number
  limit?: number
  title?: string
  titleOrDescription?: string
  // specializationId?: string
  specializationSlug?: string
  skills?: string[]
  complexity?: number[]
  rate?: number[]
  keywords?: string[]
}
