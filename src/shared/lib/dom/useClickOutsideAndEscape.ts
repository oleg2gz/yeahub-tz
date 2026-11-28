import { useEffect } from 'react'

import type { RefObject } from 'react'

export function useClickOutsideAndEscape(
  refs: RefObject<HTMLElement | null> | RefObject<HTMLElement | null>[],
  callback: () => void,
  isActive: boolean = true,
) {
  useEffect(() => {
    if (!isActive) return

    const refsArray = Array.isArray(refs) ? refs : [refs]

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const isInside = refsArray.some(
        (ref) => ref.current && ref.current.contains(event.target as Node),
      )

      if (!isInside) {
        callback()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        callback()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [refs, callback, isActive])
}
