import { IconWrapper, Icon } from '@/shared/assets'
import s from './DropdownMenu.module.css'

import type { ReactNode, RefObject } from 'react'

type MenuProps = {
  isOpen: boolean
  onToggle: () => void
  children: ReactNode
  menuRef?: RefObject<HTMLDivElement | null>
}

export function DropdownMenu({
  isOpen,
  onToggle,
  children,
  menuRef,
}: MenuProps) {
  return (
    <div className={s.dropdownWrapper} ref={menuRef}>
      <button
        className={s.dropdownBtn}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        Подготовка
        <IconWrapper>
          <Icon.ChevronUpDown color="#64748b" isOpen={isOpen} />
        </IconWrapper>
      </button>

      <div className={`${s.dropdown} ${isOpen ? s.isOpen : ''}`}>
        {children}
      </div>
    </div>
  )
}
