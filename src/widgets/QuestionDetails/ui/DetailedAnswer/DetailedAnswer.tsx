import { FormattedContent } from '@/shared/ui'

import { Icon } from '@/shared/assets'
import s from './DetailedAnswer.module.css'

import type { QuestionType } from '@/entities/question'

type DetailedAnswerProps = {
  question: QuestionType
  isOpen: boolean
  onToggle: () => void
}

export function DetailedAnswer({
  question,
  isOpen,
  onToggle,
}: DetailedAnswerProps) {
  return (
    <div className="card">
      <h2 className={s.title}>Развёрнутый ответ</h2>

      <div className={`${s.detailedTextWrapper} ${isOpen ? s.expanded : ''}`}>
        <FormattedContent content={question.longAnswer} />

        {!isOpen && <div className={s.fadeOverlay}></div>}
      </div>

      <button className={s.expandBtn} onClick={onToggle}>
        {isOpen ? 'Свернуть' : 'Развернуть'}
        <Icon.ChevronUpDown isOpen={isOpen} />
      </button>
    </div>
  )
}
