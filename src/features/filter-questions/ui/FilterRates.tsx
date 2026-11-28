import { SimpleFilter } from '@/shared/ui'
import { useHandleSearchParams } from '@/shared/routing'
import { RATES } from '@/shared/config'

export function FilterRates() {
  const [searchParams, handleSearch] = useHandleSearchParams()
  const currentParamValue = searchParams.get('rate') || ''

  function chooseFilter(filterValue: string) {
    const collator = Intl.Collator([], { numeric: true })
    const valuesInURL = currentParamValue
      ? new Set(currentParamValue.split(','))
      : new Set<string>()

    valuesInURL.has(filterValue)
      ? valuesInURL.delete(filterValue)
      : valuesInURL.add(filterValue)

    handleSearch({
      rate: valuesInURL.size
        ? [...valuesInURL].sort((a, b) => collator.compare(a, b)).join(',')
        : null,
      page: null,
    })
  }

  return (
    <SimpleFilter
      title="Рейтинг вопросов"
      filters={RATES}
      currentFilterValue={currentParamValue}
      onFilterClick={chooseFilter}
    />
  )
}
