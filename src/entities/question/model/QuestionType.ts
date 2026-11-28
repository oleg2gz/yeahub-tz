import type { SkillType } from '@/entities/skill/@x/question'
import type { SpecializationType } from '@/entities/specialization/@x/question'

export type QuestionType = {
  id: number
  title: string
  slug: string
  description: string
  code: string | null
  imageSrc: string | null
  keywords: string[]
  longAnswer: string
  shortAnswer: string
  status: string
  rate: number
  complexity: number
  createdById: string
  updatedById: string
  questionSpecializations: SpecializationType[]
  questionSkills: SkillType[]
  questionTopics: {
    id: number
    title: string
    description: string
    imageSrc: string
    createdAt: string
    updatedAt: string
  }[]
  createdAt: string
  updatedAt: string
  createdBy: {
    id: string
    username: string
  }
  updatedBy: {
    id: string
    username: string
  }
}
