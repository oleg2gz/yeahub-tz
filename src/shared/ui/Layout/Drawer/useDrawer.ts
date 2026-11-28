import { useMemo, useRef } from 'react'
import {
  useFlag,
  useClickOutsideAndEscape,
  useLockBodyScroll,
} from '@/shared/lib'

export function useDrawer() {
  const { flag: isOpen, up: open, down: close } = useFlag()
  const drawerRef = useRef<HTMLDivElement>(null)
  const togglerRef = useRef<HTMLButtonElement>(null)
  const clickOutsideRefs = useMemo(() => [drawerRef, togglerRef], [])

  useClickOutsideAndEscape(clickOutsideRefs, close, isOpen)
  useLockBodyScroll(isOpen)

  return {
    drawerRef,
    togglerRef,
    isOpen,
    open,
    close,
  }
}
