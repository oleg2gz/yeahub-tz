import { useRef } from 'react'
import { useClickOutsideAndEscape, useFlag } from '@/shared/lib'

export function useDropdownMenu() {
  const { flag: isOpen, down: close, toggle } = useFlag()
  const menuRef = useRef<HTMLDivElement>(null)

  useClickOutsideAndEscape(menuRef, close, isOpen)

  return { isOpen, toggle, menuRef }
}
