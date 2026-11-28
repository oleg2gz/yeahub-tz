import { ToggleIcon } from './ToggleIcon'
import s from './Toggler.module.css'

import type { RefObject } from 'react'

type TogglerProps = {
  onClick: () => void
  ref?: RefObject<HTMLButtonElement | null>
}

export function Toggler({ onClick, ref }: TogglerProps) {
  return (
    <button className={s.togglerBtn} onClick={onClick} ref={ref}>
      <ToggleIcon className={s.toggleIcon} />
    </button>
  )
}
