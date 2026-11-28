export type SpecializationType = {
  id: number
  title: string
  slug: string
  description: string
  imageSrc: string | null
  createdAt: string
  updatedAt: string
  createdBy?: {
    id: string
    username: string
  }
}
