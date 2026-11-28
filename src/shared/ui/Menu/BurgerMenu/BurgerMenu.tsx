import { BurgerMenuIcon } from './BurgerMenuIcon'
import s from './BurgerMenu.module.css'

import type { ReactNode, RefObject } from 'react'

export type BurgerMenuProps = {
  isOpen: boolean
  onToggle: () => void
  children: ReactNode
  menuRef?: RefObject<HTMLDivElement | null>
  btnRef?: RefObject<HTMLButtonElement | null>
}

export function BurgerMenu({
  isOpen,
  onToggle,
  children,
  menuRef,
  btnRef,
}: BurgerMenuProps) {
  return (
    <>
      <button
        className={s.mobileMenuBtn}
        ref={btnRef}
        onClick={onToggle}
        aria-label="Открыть меню"
      >
        <BurgerMenuIcon isOpen={isOpen} />
      </button>

      <div
        className={`${s.mobileAuthMenu} ${isOpen ? s.isOpen : ''}`}
        ref={menuRef}
      >
        {children}
      </div>
    </>
  )
}
