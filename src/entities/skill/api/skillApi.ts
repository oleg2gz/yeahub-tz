import { baseYHApi } from '@/shared/api'

import type { SkillType } from '../model/SkillType'

type SkillParams = {
  limit: number
}

export const skillApi = baseYHApi.injectEndpoints({
  endpoints: (builder) => ({
    getSkills: builder.query<SkillType[], SkillParams>({
      query: (params) => ({
        url: '/skills',
        method: 'GET',
        params,
      }),

      providesTags: (_skills, _error, params) => [
        { type: 'Skills', id: 'LIST' },
        { type: 'Skills', id: JSON.stringify(params) },
      ],

      transformResponse: (
        response: { data: SkillType[] },
        _meta,
        arg: SkillParams,
      ) => {
        return arg.limit > 5
          ? response.data
              .filter((s) => s.id <= 65)
              .sort((a, b) => Number(a.id) - Number(b.id))
          : response.data
      },
    }),
  }),

  overrideExisting: false,
})

export const { useGetSkillsQuery } = skillApi

export type SkillApiType = typeof skillApi
