import { getQuestionQueryArgs } from '@/shared/routing'

import type { LoaderFunctionArgs } from 'react-router'
import type { AppDispatch } from '@/app/store'
import type { QuestionApiType } from '@/entities/question'
import type { SkillApiType } from '@/entities/skill'
import type { SpecializationApiType } from '@/entities/specialization'

type LoaderParams = {
  questionApi: QuestionApiType
  skillApi: SkillApiType
  specializationApi: SpecializationApiType
  dispatch: AppDispatch
}

export function createQuestionsLoader({
  questionApi,
  skillApi,
  specializationApi,
  dispatch,
}: LoaderParams) {
  return ({ request }: LoaderFunctionArgs) => {
    const url = new URL(request.url)
    const args = getQuestionQueryArgs(url.searchParams)

    dispatch(
      questionApi.endpoints.getQuestions.initiate(args, { subscribe: false }),
    )
    // .unwrap()
    dispatch(
      skillApi.endpoints.getSkills.initiate({ limit: 5 }, { subscribe: false }),
    )
    // .unwrap()
    dispatch(
      specializationApi.endpoints.getSpecializations.initiate(
        { limit: 5 },
        { subscribe: false },
      ),
    )
    // .unwrap()

    return null
  }
}
