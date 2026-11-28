import { baseYHApi } from '@/shared/api'

import type { SpecializationType } from '../model/SpecializationType'

type SpecializationParams = {
  limit: number
}

export const specializationApi = baseYHApi.injectEndpoints({
  endpoints: (builder) => ({
    getSpecializations: builder.query<
      SpecializationType[],
      SpecializationParams
    >({
      query: (params) => ({
        url: '/specializations',
        method: 'GET',
        params,
      }),

      providesTags: (_specs, _error, params) => [
        { type: 'Specs', id: 'LIST' },
        { type: 'Specs', id: JSON.stringify(params) },
      ],

      transformResponse: (
        response: { data: SpecializationType[] },
        _meta,
        arg: SpecializationParams,
      ) => {
        return arg.limit > 5
          ? response.data.filter(
              (s) => (s.id < 41 && s.id !== 38) || s.id === 260,
            )
          : response.data
      },
    }),
  }),

  overrideExisting: false,
})

export const { useGetSpecializationsQuery } = specializationApi

export type SpecializationApiType = typeof specializationApi
