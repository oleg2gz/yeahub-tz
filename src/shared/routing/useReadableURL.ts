import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Replaces encoded commas (%2C) with readable commas (,) in the browser's address bar.
 * This is purely a cosmetic enhancement and does not affect React Router's internal state.
 */
export function useReadableURL() {
  const location = useLocation()

  useEffect(() => {
    const currentSearch = window.location.search

    if (!currentSearch.includes('%2C')) return

    const readableSearch = currentSearch.replace(/%2C/gi, ',')
    const newUrl = `${window.location.pathname}${readableSearch}${window.location.hash}`

    // Update without triggering a React Router navigation or adding to history
    window.history.replaceState(null, '', newUrl)
  }, [location.search])
}
