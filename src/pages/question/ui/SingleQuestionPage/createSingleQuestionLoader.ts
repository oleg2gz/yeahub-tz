import type { LoaderFunctionArgs } from 'react-router'
import type { AppDispatch } from '@/app/store'
import type { QuestionApiType } from '@/entities/question'

type LoaderParams = {
  questionApi: QuestionApiType
  dispatch: AppDispatch
}

export function createSingleQuestionLoader({
  questionApi,
  dispatch,
}: LoaderParams) {
  return ({ params }: LoaderFunctionArgs) => {
    const questionId = Number(params.questionId)

    if (!Number.isFinite(questionId)) {
      throw new Response('Invalid question ID', {
        status: 404,
        statusText: 'Not Found',
      })
    }

    dispatch(
      questionApi.endpoints.getQuestionById.initiate(questionId, {
        subscribe: false,
      }),
    )
    // .unwrap()

    return null
  }
}
