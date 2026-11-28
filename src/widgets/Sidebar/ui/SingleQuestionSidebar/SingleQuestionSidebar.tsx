import { AuthorFilter } from '@/entities/question/ui'
import {
  FilterKeywords,
  FilterSingleQuestionSkills,
} from '@/features/filter-questions'
import { Banner } from '@/shared/ui'

import s from './SingleQuestionSidebar.module.css'

import type { QuestionType } from '@/entities/question'

type SingleQuestionSidebarProps = {
  question: QuestionType
}

export function SingleQuestionSidebar({
  question,
}: SingleQuestionSidebarProps) {
  return (
    <aside className={`card ${s.sidebar}`}>
      <div className={s.filterGroup}>
        <h3 className={s.filterTitle}>Уровень:</h3>

        <div className={s.filterRow}>
          <span className={s.filterLabel}>
            Сложность: <span className={s.badge}>{question.complexity}</span>
          </span>

          <span className={s.filterLabel}>
            Рейтинг: <span className={s.badge}>{question.rate}</span>
          </span>
        </div>
      </div>

      <div className={s.filterGroup}>
        <h3 className={s.filterTitle}>Навыки:</h3>

        <FilterSingleQuestionSkills skills={question.questionSkills} />
      </div>

      <FilterKeywords keywords={question.keywords} />

      <AuthorFilter username={question.createdBy.username} />

      <Banner />
    </aside>
  )
}
