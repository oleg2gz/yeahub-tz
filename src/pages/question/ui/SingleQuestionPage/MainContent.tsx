import { Link } from 'react-router'
import { QuestionDetails } from '@/widgets/QuestionDetails'
import { NavigateQuestions } from '@/features/navigate-questions'
import { FetchBar, Toggler } from '@/shared/ui'

import { Icon } from '@/shared/assets'
import s from './SingleQuestionPage.module.css'

import type { QuestionType } from '@/entities/question'
import type { useDrawer } from '@/shared/ui'

type MainContentProps = {
  question: QuestionType
  showFetchBar: boolean
  backLink: string
  isOpen: boolean
  onToggle: () => void
  drawer: ReturnType<typeof useDrawer>
}

export function MainContent({
  question,
  showFetchBar,
  backLink,
  isOpen,
  onToggle,
  drawer,
}: MainContentProps) {
  return (
    <div
      className={s.mainColumn}
      data-fetching={showFetchBar}
      aria-busy={showFetchBar}
    >
      <FetchBar active={showFetchBar} />

      <div className={s.topRow}>
        <Link to={backLink} className={s.backLink}>
          <Icon.Chevron />
          Назад
        </Link>

        <Toggler onClick={drawer.open} ref={drawer.togglerRef} />
      </div>

      <QuestionDetails question={question} isOpen={isOpen} onToggle={onToggle}>
        <NavigateQuestions currentId={question.id} />
      </QuestionDetails>
    </div>
  )
}
