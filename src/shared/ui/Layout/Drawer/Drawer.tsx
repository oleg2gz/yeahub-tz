import { createPortal } from 'react-dom'

import { Icon } from '@/shared/assets'
import s from './Drawer.module.css'

import type { ReactNode, RefObject } from 'react'

type DrawerProps = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  ref?: RefObject<HTMLDivElement | null>
}

export function Drawer({ isOpen, onClose, children, ref }: DrawerProps) {
  return createPortal(
    <div className={`${s.overlay} ${isOpen ? s.isOpen : ''}`} onClick={onClose}>
      <div className={s.drawer} onClick={(e) => e.stopPropagation()} ref={ref}>
        <button
          className={s.closeBtn}
          onClick={onClose}
          aria-label="Закрыть меню"
        >
          <Icon.Close color="#f3164e" />
        </button>

        <div className={s.drawerContent}>{children}</div>
      </div>
    </div>,
    document.body,
  )
}
