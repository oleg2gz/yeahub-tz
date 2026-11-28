import s from './CustomRadioButton.module.css'

import type { ReactNode } from 'react'

type CustomRadioButtonProps = {
  groupName: string
  isChecked: boolean
  onChange: () => void
  children: ReactNode
}

export function CustomRadioButton({
  groupName,
  isChecked,
  onChange,
  children,
}: CustomRadioButtonProps) {
  return (
    <label className={s.radioLabel}>
      <input
        type="radio"
        name={groupName}
        checked={isChecked}
        onChange={onChange}
        className={s.hiddenInput}
      />
      <span className={s.customRadio} />
      {children}
    </label>
  )
}
