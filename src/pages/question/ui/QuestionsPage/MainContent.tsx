import { Pagination } from '@/features/pagination'
import { RenderAccordionDetails } from '@/entities/question'
import { Accordion, FetchBar, Message, Toggler } from '@/shared/ui'

import s from './QuestionsPage.module.css'

import type { QuestionType } from '@/entities/question'
import type { ResponseType } from '@/shared/api/types'
import type { useDrawer } from '@/shared/ui'

type MainContentProps = {
  pageTitle: string
  questions: ResponseType<QuestionType[]>
  showFetchBar: boolean
  backLink: string
  drawer: ReturnType<typeof useDrawer>
}

export function MainContent({
  pageTitle,
  questions,
  showFetchBar,
  backLink,
  drawer,
}: MainContentProps) {
  return (
    <div
      className={s.mainColumn}
      data-fetching={showFetchBar}
      aria-busy={showFetchBar}
    >
      <FetchBar active={showFetchBar} />

      <div className={s.questionsHeader}>
        <h1 className={s.pageTitle}>{pageTitle}</h1>

        <Toggler onClick={drawer.open} ref={drawer.togglerRef} />
      </div>

      {questions.data.length === 0 ? (
        <Message bare />
      ) : (
        <>
          <Accordion
            key={questions.page}
            items={questions.data}
            renderContent={(q) => (
              <RenderAccordionDetails
                question={q}
                backLink={backLink}
                listIds={questions.data.map((item) => item.id)}
              />
            )}
          />

          <Pagination
            total={questions.total}
            limit={questions.limit}
            current={questions.page}
          />
        </>
      )}
    </div>
  )
}
