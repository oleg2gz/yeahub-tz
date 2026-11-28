import { useGetSkillsQuery } from '@/entities/skill'
import { useFilterSkills } from './useFilterSkills'
import { ExpandableFilter } from '@/shared/ui'
import { useFlag } from '@/shared/lib'

export function FilterSkills() {
  const { currentSkills, toggleSkill } = useFilterSkills()
  const skillsExpandApi = useFlag()

  const { data: skills = [] } = useGetSkillsQuery({
    limit: skillsExpandApi.flag ? 100 : 5,
  })

  const filterOptions = skills.map((skill) => ({
    id: skill.id,
    title: skill.title,
    value: String(skill.id),
  }))

  return (
    <ExpandableFilter
      title="Выберите навыки"
      variant="skill"
      filters={filterOptions}
      currentFilterValue={currentSkills}
      hasIcon
      isOpen={skillsExpandApi.flag}
      toggleOpen={skillsExpandApi.toggle}
      onFilterClick={(value) => toggleSkill(value, false)}
    />
  )
}
