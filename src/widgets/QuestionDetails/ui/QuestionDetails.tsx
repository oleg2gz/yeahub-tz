import { ArticleHero } from './ArticleHero/ArticleHero'
import { ShortAnswer } from './ShortAnswer/ShortAnswer'
import { DetailedAnswer } from './DetailedAnswer/DetailedAnswer'

import s from './QuestionDetails.module.css'

import type { ReactNode } from 'react'
import type { QuestionType } from '@/entities/question'

type QuestionDetailsProps = {
  question: QuestionType
  isOpen: boolean
  onToggle: () => void
  children: ReactNode
}

export function QuestionDetails({
  question,
  isOpen,
  onToggle,
  children,
}: QuestionDetailsProps) {
  return (
    <article className={s.articleWrapper}>
      <ArticleHero question={question} />

      {children}

      <ShortAnswer question={question} />

      <DetailedAnswer question={question} isOpen={isOpen} onToggle={onToggle} />
    </article>
  )
}
