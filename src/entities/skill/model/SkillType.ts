import type { SpecializationType } from '@/entities/specialization'

export type SkillType = {
  id: number
  title: string
  description: string
  imageSrc: string | null
  createdAt: string
  updatedAt: string
  specializations: SpecializationType[]
  createdBy?: {
    id: string
    username: string
  }
}
