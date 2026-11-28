export const ROUTE = {
  home: '/',
  questions: '/questions',
  singleQuestion: (id: string | number) => `/questions/${id}`,
  devTools: '/dev-tools',
  test: {
    loaderDev: '/error-test-loader',
    loaderProd: '/error-test-loader-prod',
    componentDev: '/error-test-component',
    componentProd: '/error-test-component-prod',
  },
  notFound: '*',
} as const

/**
 * Appends search parameters to a path.
 * Handles URLSearchParams, strings with or without '?'.
 */
export function withSearch(
  path: string,
  params?: URLSearchParams | string | null,
): string {
  if (!params) return path

  const searchStr =
    typeof params === 'string' ? params.replace(/^\?/, '') : params.toString()

  return searchStr ? `${path}?${searchStr}` : path
}
