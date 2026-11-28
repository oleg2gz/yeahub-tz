import { FilterButton } from '../../Button/FilterButton/FilterButton'

import { Icon } from '@/shared/assets'
import s from './ExpandableFilter.module.css'

type VariantType = 'spec' | 'skill'

export type FilterOption = {
  id: string | number
  title: string
  value: string
}

type ExpandableFilterProps = {
  title: string
  variant: VariantType
  filters: FilterOption[]
  currentFilterValue: string | null
  hasIcon?: boolean
  isOpen: boolean
  toggleOpen: () => void
  onFilterClick: (value: string) => void
}

export function ExpandableFilter({
  title,
  variant,
  filters,
  currentFilterValue,
  hasIcon,
  isOpen,
  toggleOpen,
  onFilterClick,
}: ExpandableFilterProps) {
  const expandedClass = s[`show-more-${variant}`]
  const filterContainerClass = `${s.pillContainer} ${s[`pillContainer-${variant}`]} ${isOpen ? expandedClass : ''}`

  const activeValues = currentFilterValue?.split(',') ?? []
  const showExpandButton = filters.length >= 5

  const filterButtons = filters.map((filter) => {
    const isActive = activeValues.includes(filter.value)

    return (
      <FilterButton
        key={filter.id}
        isActive={isActive}
        onClick={() => onFilterClick(filter.value)}
        icon={hasIcon ? <Icon.Skill size={20} /> : undefined}
      >
        {filter.title}
      </FilterButton>
    )
  })

  return (
    <section className={s.filterSection}>
      <h2 className={s.sectionTitle}>{title}</h2>

      <div className={filterContainerClass}>
        <div className={s.pillList}>{filterButtons}</div>
      </div>

      {showExpandButton && (
        <button className={s.link} onClick={toggleOpen}>
          {isOpen ? 'Скрыть' : 'Посмотреть все'}
        </button>
      )}
    </section>
  )
}
