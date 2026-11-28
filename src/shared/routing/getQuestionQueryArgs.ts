import type { QuestionsRequestParamsType } from '@/entities/question'

export function getQuestionQueryArgs(
  searchParams: URLSearchParams,
): QuestionsRequestParamsType {
  const rawComplexity = searchParams.get('complexity')
  const rawRate = searchParams.get('rate')

  return {
    page: Number(searchParams.get('page')) || 1,
    title: searchParams.get('title') || undefined,
    titleOrDescription: searchParams.get('titleOrDescription') || undefined,
    specializationSlug: searchParams.get('spec') || 'react-frontend-developer',
    skills: searchParams.get('skills')?.split(','),
    keywords: searchParams.get('keywords')?.split(','),
    complexity: rawComplexity
      ? rawComplexity.split(',').map(Number)
      : undefined,
    rate: rawRate ? rawRate.split(',').map(Number) : undefined,
  }
}
