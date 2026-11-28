import { baseYHApi } from '@/shared/api'

import type { ResponseType } from '@/shared/api/types'
import type { QuestionType } from '../model/QuestionType'
import type { QuestionsRequestParamsType } from '../model/QuestionsRequestParamsType'

type QuestionsResponseType = ResponseType<QuestionType[]>

export const questionApi = baseYHApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestions: builder.query<
      QuestionsResponseType,
      QuestionsRequestParamsType
    >({
      query: (params) => ({
        url: '/questions/public-questions',
        method: 'GET',
        params: {
          ...params,
          page: params.page ?? 1,
          limit: params.limit ?? 10,
          skills: params.skills?.length
            ? [...params.skills].sort().join(',')
            : undefined,
          complexity: params.complexity?.length
            ? params.complexity.join(',')
            : undefined,
          rate: params.rate?.length ? params.rate.join(',') : undefined,
          keywords: params.keywords?.length
            ? params.keywords.join(',')
            : undefined,
        },
      }),

      providesTags: (_result, _error, arg) => [
        { type: 'Questions', id: 'LIST' },
        { type: 'Questions', id: JSON.stringify(arg) },
      ],

      keepUnusedDataFor: 30,
    }),

    getQuestionById: builder.query<QuestionType, number | string>({
      query: (id) => `/questions/public-questions/${id}`,

      providesTags: (_result, _error, id) => [{ type: 'Questions', id }],
    }),
  }),

  overrideExisting: false,
})

export const { useGetQuestionsQuery, useGetQuestionByIdQuery } = questionApi

export type QuestionApiType = typeof questionApi
