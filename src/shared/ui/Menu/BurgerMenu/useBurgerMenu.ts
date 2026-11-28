import { useMemo, useRef } from 'react'
import { useClickOutsideAndEscape, useFlag } from '@/shared/lib'

export function useBurgerMenu() {
  const { flag: isOpen, down: close, toggle } = useFlag()
  const menuRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const clickOutsideRefs = useMemo(() => [menuRef, btnRef], [])

  useClickOutsideAndEscape(clickOutsideRefs, close, isOpen)

  return { isOpen, toggle, menuRef, btnRef }
}
