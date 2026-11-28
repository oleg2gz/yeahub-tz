import { useEffect, useRef, useState } from 'react'
import { SearchInput } from '@/shared/ui'
import { useHandleSearchParams } from '@/shared/routing'
import { useDebounce, useFlag, usePrevious } from '@/shared/lib'

export function SearchQuestions() {
  const [searchParams, handleSearch] = useHandleSearchParams()
  const activeParam = searchParams.has('titleOrDescription')
    ? 'titleOrDescription'
    : 'title'
  const urlSearchTerm = searchParams.get(activeParam) ?? ''
  const lastUrlSearchTermRef = useRef(urlSearchTerm)

  const [search, setSearch] = useState(urlSearchTerm)
  const debouncedSearchTerm = useDebounce(search, 300)
  const searchTerm = debouncedSearchTerm.trim()
  const [prevSearchTerm, setSame] = usePrevious(searchTerm)
  const searchApi = useFlag()

  useEffect(() => {
    if (urlSearchTerm !== lastUrlSearchTermRef.current) {
      lastUrlSearchTermRef.current = urlSearchTerm

      if (urlSearchTerm !== searchTerm) {
        setSearch(urlSearchTerm)
      }
      return
    }

    if (urlSearchTerm === searchTerm) {
      setSame()
      return
    }

    const isCleared = !searchTerm
    const isNewSearch = !prevSearchTerm || !searchTerm.includes(prevSearchTerm)

    if (isCleared) {
      handleSearch(
        { [activeParam]: null, keywords: null, page: null },
        { replace: true },
      )
    } else if (isNewSearch) {
      handleSearch(
        { [activeParam]: searchTerm, keywords: null, page: null },
        { replace: true },
      )
      setSame()
    } else {
      // Extending the existing search
      handleSearch({ [activeParam]: searchTerm }, { replace: true })
    }
  }, [searchTerm, urlSearchTerm, activeParam, handleSearch, setSame])

  return (
    <SearchInput
      value={search}
      onSearch={setSearch}
      onFocus={searchApi.up}
      onBlur={searchApi.down}
    />
  )
}
