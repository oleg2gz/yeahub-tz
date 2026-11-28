import { FormattedContent } from '@/shared/ui'

import s from './ShortAnswer.module.css'

import type { QuestionType } from '@/entities/question'

type ShortAnswerProps = {
  question: QuestionType
}

export function ShortAnswer({ question }: ShortAnswerProps) {
  return (
    <div className="card">
      <h2 className={s.title}>Краткий ответ</h2>

      <FormattedContent content={question.shortAnswer} />
    </div>
  )
}
