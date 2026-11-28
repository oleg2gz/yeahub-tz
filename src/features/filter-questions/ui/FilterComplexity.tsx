import { SimpleFilter } from '@/shared/ui'
import { useHandleSearchParams } from '@/shared/routing'
import { COMPLEXITY } from '@/shared/config'

export function FilterComplexity() {
  const [searchParams, handleSearch] = useHandleSearchParams()
  const currentParamValue = searchParams.get('complexity') || ''
  const urlNumbers = currentParamValue.split(',').filter(Boolean)

  // 2. Find which COMPLEXITY groups are fully present in the URL
  const activeValues = COMPLEXITY.filter((c) =>
    c.apiValue.split(',').every((val) => urlNumbers.includes(val)),
  ).map((c) => c.apiValue)
  // Result: ['1,2,3', '9,10']

  function chooseFilter(filterValue: string) {
    const isActive = activeValues.includes(filterValue)
    const newValues = isActive
      ? activeValues.filter((v) => v !== filterValue)
      : [...activeValues, filterValue]

    const collator = Intl.Collator([], { numeric: true })

    handleSearch({
      complexity:
        newValues.length > 0
          ? newValues.sort((a, b) => collator.compare(a, b)).join(',')
          : null,
      page: null,
    })
  }

  return (
    <SimpleFilter
      title="Уровень сложности"
      filters={COMPLEXITY}
      currentFilterValue={currentParamValue}
      onFilterClick={chooseFilter}
    />
  )
}
