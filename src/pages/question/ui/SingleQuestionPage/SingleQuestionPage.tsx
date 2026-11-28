import { useLocation, useParams } from 'react-router'
import { useGetQuestionByIdQuery } from '@/entities/question'
import { SingleQuestionSkeleton } from './SingleQuestionSkeleton/SingleQuestionSkeleton'
import { MainContent } from './MainContent'
import { SingleQuestionSidebar } from '@/widgets/Sidebar'
import { Drawer, useDrawer, ErrorMessage, TwoColumnLayout } from '@/shared/ui'
import { useFlag } from '@/shared/lib'
import { ROUTE } from '@/shared/routing'

export function SingleQuestionPage() {
  const params = useParams()
  const questionId = Number(params.questionId)
  const location = useLocation()
  const backLink = location.state?.backLink || ROUTE.questions

  const expandApi = useFlag()
  const drawer = useDrawer()

  const {
    data: question,
    isLoading,
    isFetching,
    isError,
  } = useGetQuestionByIdQuery(questionId, {
    skip: !Number.isFinite(questionId),
  })

  if (isLoading) return <SingleQuestionSkeleton />
  if (isError || question == null) {
    return (
      <ErrorMessage
        title="Не удалось загрузить вопрос"
        message="Попробуйте обновить страницу. Если проблема повторится — вернитесь позже."
      />
    )
  }

  return (
    <>
      <TwoColumnLayout>
        <MainContent
          question={question}
          showFetchBar={isFetching && !isLoading}
          backLink={backLink}
          isOpen={expandApi.flag}
          onToggle={expandApi.toggle}
          drawer={drawer}
        />

        <SingleQuestionSidebar question={question} />
      </TwoColumnLayout>

      <Drawer
        isOpen={drawer.isOpen}
        onClose={drawer.close}
        ref={drawer.drawerRef}
      >
        <SingleQuestionSidebar question={question} />
      </Drawer>
    </>
  )
}
