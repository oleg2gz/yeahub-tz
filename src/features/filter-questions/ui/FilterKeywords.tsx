import { useLocation, useNavigate } from 'react-router'
import { KeywordsFilter } from '@/entities/question/ui'
import { ROUTE, withSearch } from '@/shared/routing'

type FilterKeywordsProps = {
  keywords: string[]
}

export function FilterKeywords({ keywords }: FilterKeywordsProps) {
  const navigate = useNavigate()
  const location = useLocation()

  function navigateWithKeywords(newKeywords: string) {
    const backLink = location.state?.backLink || window.location.search
    const sp = new URL(backLink, window.location.origin).searchParams

    sp.set('keywords', newKeywords)
    sp.delete('page')

    navigate(withSearch(ROUTE.questions, sp))
  }

  function handleSingleKeywordClick(keyword: string) {
    navigateWithKeywords(keyword)
  }

  function handleAllKeywordsClick() {
    navigateWithKeywords(keywords.join(','))
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleAllKeywordsClick()
    }
  }

  return (
    <KeywordsFilter
      keywords={keywords}
      onSingleKeywordClick={handleSingleKeywordClick}
      onAllKeywordsClick={handleAllKeywordsClick}
      onKeyDown={handleKeyDown}
    />
  )
}
