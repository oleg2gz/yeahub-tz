import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { useGetQuestionsQuery } from '@/entities/question'
import { useGetSpecializationsQuery } from '@/entities/specialization'
import { QuestionsSkeleton } from './QuestionSkeleton/QuestionsSkeleton'
import { MainContent } from './MainContent'
import { QuestionsSidebar } from '@/widgets/Sidebar'
import { Drawer, ErrorMessage, TwoColumnLayout, useDrawer } from '@/shared/ui'
import { getQuestionQueryArgs, ROUTE, withSearch } from '@/shared/routing'

export function QuestionsPage() {
  const [searchParams] = useSearchParams()
  const backLink = withSearch(ROUTE.questions, searchParams)

  const {
    data: questions,
    isLoading,
    isFetching,
    isError,
  } = useGetQuestionsQuery(getQuestionQueryArgs(searchParams))

  const drawer = useDrawer()

  // Dynamic Title Logic
  const specSlug = searchParams.get('spec') || 'react-frontend-developer'
  const { data: specs = [] } = useGetSpecializationsQuery({ limit: 100 })
  const currentSpec = specs.find((s) => s.slug === specSlug)
  const pageTitle = currentSpec ? `Вопросы ${currentSpec.title}` : 'Вопросы'

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  if (isLoading) return <QuestionsSkeleton />
  if (isError || questions == null) {
    return (
      <ErrorMessage
        title="Не удалось загрузить вопросы"
        message="Попробуйте обновить страницу. Если проблема повторится — вернитесь позже."
      />
    )
  }

  return (
    <>
      <TwoColumnLayout>
        <MainContent
          pageTitle={pageTitle}
          questions={questions}
          showFetchBar={isFetching && !isLoading}
          backLink={backLink}
          drawer={drawer}
        />

        <QuestionsSidebar />
      </TwoColumnLayout>

      <Drawer
        isOpen={drawer.isOpen}
        onClose={drawer.close}
        ref={drawer.drawerRef}
      >
        <QuestionsSidebar />
      </Drawer>
    </>
  )
}
