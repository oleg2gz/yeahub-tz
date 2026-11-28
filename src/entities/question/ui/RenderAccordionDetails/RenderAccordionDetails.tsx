import { Link } from 'react-router'
import { FormattedContent } from '@/shared/ui'
import { ROUTE } from '@/shared/routing'

import s from './RenderAccordionDetails.module.css'

import type { QuestionType } from '../../model/QuestionType'

type RenderAccordionDetailsProps = {
  question: QuestionType
  backLink: string
  listIds: number[]
}

export function RenderAccordionDetails({
  question,
  backLink,
  listIds,
}: RenderAccordionDetailsProps) {
  return (
    <div className={s.accordionContent}>
      <div className={s.metaTags}>
        {question.rate !== undefined && (
          <span className={s.tag}>
            Рейтинг: <span className={s.tagBadge}>{question.rate}</span>
          </span>
        )}

        <span className={s.tag}>
          Сложность: <span className={s.tagBadge}>{question.complexity}</span>
        </span>
      </div>

      <FormattedContent content={question.shortAnswer} className={s.noMargin} />

      <Link
        className={s.moreDetailsBtn}
        to={ROUTE.singleQuestion(question.id)}
        state={{ backLink, listIds }}
      >
        Подробнее &rarr;
      </Link>
    </div>
  )
}
