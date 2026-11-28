import { useLocation, useNavigate } from 'react-router'
import { ROUTE, withSearch, useHandleSearchParams } from '@/shared/routing'

export function useFilterSkills() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, handleSearch] = useHandleSearchParams()
  const currentSkills = searchParams.get('skills')

  const toggleSkill = (skillId: number | string, navigateAway = false) => {
    const skillsSet = currentSkills
      ? new Set(currentSkills.split(','))
      : new Set<string>()
    const idStr = String(skillId)

    skillsSet.has(idStr) ? skillsSet.delete(idStr) : skillsSet.add(idStr)

    const newSkills = formatSkills(skillsSet)

    if (navigateAway) {
      const backLink = location.state?.backLink || window.location.search
      const sp = new URL(backLink, window.location.origin).searchParams

      if (newSkills) {
        sp.set('skills', newSkills)
      } else {
        sp.delete('skills')
      }

      sp.delete('page')
      sp.delete('keywords')

      navigate(withSearch(ROUTE.questions, sp))
    } else {
      handleSearch({ skills: newSkills, page: null, keywords: null })
    }
  }

  return { currentSkills, toggleSkill }
}

/**
 * Formats a Set of skill IDs into a comma-separated string.
 * Sorts them numerically so URLs are stable (e.g., 1,2,10 instead of 1,10,2).
 * Returns null if the Set is empty (which removes the param from the URL).
 */
function formatSkills(skillsSet: Set<string>): string | null {
  return skillsSet.size !== 0
    ? [...skillsSet].sort((a, b) => Number(a) - Number(b)).join(',')
    : null
}
