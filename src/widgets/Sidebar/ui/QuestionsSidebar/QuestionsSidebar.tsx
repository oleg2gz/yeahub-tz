import {
  FilterSkills,
  FilterSpecialization,
  FilterComplexity,
  FilterRates,
} from '@/features/filter-questions'
import { SearchQuestions, SearchModeToggle } from '@/features/search-questions'

import s from './QuestionsSidebar.module.css'

export function QuestionsSidebar() {
  return (
    <aside className={`card ${s.sidebar}`}>
      <SearchQuestions />
      <SearchModeToggle />

      <FilterSpecialization />

      <FilterSkills />

      <FilterComplexity />

      <FilterRates />
    </aside>
  )
}
