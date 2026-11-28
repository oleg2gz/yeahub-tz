import { useId } from 'react'
import { CustomRadioButton } from '@/shared/ui'
import { useHandleSearchParams } from '@/shared/routing'

import s from './SearchModeToggle.module.css'

export function SearchModeToggle() {
  const [searchParams, handleSearch] = useHandleSearchParams()
  const isDescSearch = searchParams.has('titleOrDescription')
  const groupName = useId()

  const currentQuery =
    searchParams.get('title') || searchParams.get('titleOrDescription') || null

  function handleModeChange(mode: 'title' | 'titleOrDescription') {
    if (mode === 'title' && isDescSearch) {
      handleSearch({
        titleOrDescription: null,
        title: currentQuery,
        page: null,
      })
    } else if (mode === 'titleOrDescription' && !isDescSearch) {
      handleSearch({
        title: null,
        titleOrDescription: currentQuery,
        page: null,
      })
    }
  }

  return (
    <div className={s.radioGroup} role="radiogroup" aria-label="Режим поиска">
      <CustomRadioButton
        groupName={groupName}
        isChecked={!isDescSearch}
        onChange={() => handleModeChange('title')}
      >
        Заголовки
      </CustomRadioButton>

      <CustomRadioButton
        groupName={groupName}
        isChecked={isDescSearch}
        onChange={() => handleModeChange('titleOrDescription')}
      >
        Заголовки и описание
      </CustomRadioButton>
    </div>
  )
}
