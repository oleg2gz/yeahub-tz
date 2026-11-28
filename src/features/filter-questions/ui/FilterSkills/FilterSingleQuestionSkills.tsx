import { ExpandableFilter } from '@/shared/ui'
import { useFilterSkills } from './useFilterSkills'
import { useFlag } from '@/shared/lib'

import type { SkillType } from '@/entities/skill'

type FilterQuestionSkillsProps = {
  skills: SkillType[]
}

export function FilterSingleQuestionSkills({
  skills,
}: FilterQuestionSkillsProps) {
  const { currentSkills, toggleSkill } = useFilterSkills()
  const expandApi = useFlag()

  const filterOptions = skills.map((skill) => ({
    id: skill.id,
    title: skill.title,
    value: String(skill.id),
  }))

  return (
    <ExpandableFilter
      title="Навыки:"
      variant="skill"
      filters={filterOptions}
      currentFilterValue={currentSkills}
      hasIcon
      isOpen={expandApi.flag}
      toggleOpen={expandApi.toggle}
      onFilterClick={(value) => toggleSkill(value, true)}
    />
  )
}
