import { useGetSpecializationsQuery } from '@/entities/specialization'
import { ExpandableFilter } from '@/shared/ui'
import { useHandleSearchParams } from '@/shared/routing'
import { useFlag } from '@/shared/lib'

export function FilterSpecialization() {
  const [searchParams, handleSearch] = useHandleSearchParams()
  const currentFilterValue =
    searchParams.get('spec') || 'react-frontend-developer'
  const specsExpandApi = useFlag()

  const { data: specs = [] } = useGetSpecializationsQuery({
    limit: specsExpandApi.flag ? 100 : 5,
  })

  const filterOptions = specs.map((spec) => ({
    id: spec.id,
    title: spec.title,
    value: spec.slug,
  }))

  function chooseFilter(filterValue: string) {
    const lastSpec = searchParams.get('spec')
    const isClickingFallback = !lastSpec && filterValue === currentFilterValue

    if (isClickingFallback) return

    handleSearch({
      spec: filterValue === currentFilterValue ? null : filterValue,
      page: null,
      keywords: null,
    })
  }

  return (
    <ExpandableFilter
      title="Специализация"
      variant="spec"
      filters={filterOptions}
      currentFilterValue={currentFilterValue}
      isOpen={specsExpandApi.flag}
      toggleOpen={specsExpandApi.toggle}
      onFilterClick={chooseFilter}
    />
  )
}
