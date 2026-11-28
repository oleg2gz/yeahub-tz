import s from './FilterButton.module.css'

import type { ReactNode } from 'react'

type FilterButtonProps = {
  variant?: 'default' | 'sm'
  icon?: ReactNode
  isActive: boolean
  onClick: () => void
  children: ReactNode
}

export function FilterButton({
  variant = 'default',
  icon,
  isActive,
  onClick,
  children,
}: FilterButtonProps) {
  const className = [
    s.pill,
    variant === 'sm' ? s.sm : '',
    icon ? s.hasIcon : '',
    isActive ? s.active : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button className={className} onClick={onClick}>
      {icon && <span className={s.iconWrapper}>{icon}</span>}

      {children}
    </button>
  )
}
