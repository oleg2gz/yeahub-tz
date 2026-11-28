import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const baseYHApi = createApi({
  reducerPath: 'questionsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    // baseUrl: 'https://api.yeatwork.ru',
  }),

  tagTypes: ['Questions', 'Specs', 'Skills'],

  endpoints: () => ({}),
})
