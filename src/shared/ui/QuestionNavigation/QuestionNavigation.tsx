import { Icon } from '@/shared/assets'
import s from './QuestionNavigation.module.css'

type QuestionNavigationProps = {
  isPrevDisabled: boolean
  isNextDisabled: boolean
  onPrev: () => void
  onNext: () => void
}

export function QuestionNavigation({
  isPrevDisabled,
  isNextDisabled,
  onPrev,
  onNext,
}: QuestionNavigationProps) {
  return (
    <div className={`card ${s.navCard}`}>
      <button
        className={s.navBtn}
        onClick={onPrev}
        disabled={isPrevDisabled}
        aria-label="Предыдущий вопрос"
      >
        <Icon.Chevron />
        Предыдущий
      </button>

      <button
        className={s.navBtn}
        onClick={onNext}
        disabled={isNextDisabled}
        aria-label="Следующий вопрос"
      >
        Следующий
        <Icon.Chevron isRight />
      </button>
    </div>
  )
}
