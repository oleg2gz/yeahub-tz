import { useLocation, useNavigate } from 'react-router'
import { QuestionNavigation } from '@/shared/ui'
import { ROUTE } from '@/shared/routing'

type LocationState = {
  backLink?: string
  listIds?: number[]
}

type NavigateQuestionsProps = {
  currentId: number
}

export function NavigateQuestions({ currentId }: NavigateQuestionsProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as LocationState | null
  const listIds = state?.listIds || []

  if (listIds.length === 0) return null

  const currentIndex = listIds.indexOf(currentId)
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex !== -1 && currentIndex < listIds.length - 1

  const handlePrev = () => {
    if (hasPrev) {
      navigate(ROUTE.singleQuestion(listIds[currentIndex - 1]), { state })
    }
  }
  const handleNext = () => {
    if (hasNext) {
      navigate(ROUTE.singleQuestion(listIds[currentIndex + 1]), { state })
    }
  }

  return (
    <QuestionNavigation
      onPrev={handlePrev}
      onNext={handleNext}
      isPrevDisabled={!hasPrev}
      isNextDisabled={!hasNext}
    />
  )
}
