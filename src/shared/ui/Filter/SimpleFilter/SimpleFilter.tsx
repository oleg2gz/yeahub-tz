import { FilterButton } from '../../Button/FilterButton/FilterButton'

import s from './SimpleFilter.module.css'

type FilterType = {
  id: number
  label: string
  apiValue: string
}

type SimpleFilterProps = {
  title: string
  filters: FilterType[]
  currentFilterValue: string
  onFilterClick: (filter: string) => void
}

export function SimpleFilter({
  title,
  filters,
  currentFilterValue,
  onFilterClick,
}: SimpleFilterProps) {
  const filterButtons = filters.map((filter) => {
    const isActive = currentFilterValue.includes(filter.apiValue)

    return (
      <FilterButton
        key={filter.id}
        isActive={isActive}
        onClick={() => onFilterClick(filter.apiValue)}
        variant="sm"
      >
        {filter.label}
      </FilterButton>
    )
  })

  return (
    <section className={s.filterSection}>
      <h2 className={s.sectionTitle}>{title}</h2>

      <div className={s.pillList}>{filterButtons}</div>
    </section>
  )
}
