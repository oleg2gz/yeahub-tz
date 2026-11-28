import { useEffect } from 'react'

export function useLockBodyScroll(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return

    // 1. Save the original values
    const originalHtmlOverflow = document.documentElement.style.overflow
    const originalBodyOverflow = document.body.style.overflow
    const originalHtmlOverscroll =
      document.documentElement.style.overscrollBehavior
    const originalBodyOverscroll = document.body.style.overscrollBehavior
    const originalBodyPadding = document.body.style.paddingRight

    // 2. Calculate scrollbar width to prevent layout shift
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth

    // 3. Apply the lock and mobile overscroll fix
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overscrollBehavior = 'none'
    document.body.style.overscrollBehavior = 'none'

    // 4. Compensate for the missing scrollbar
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overscrollBehavior = originalHtmlOverscroll
      document.body.style.overscrollBehavior = originalBodyOverscroll
      document.body.style.paddingRight = originalBodyPadding
    }
  }, [isLocked])
}
