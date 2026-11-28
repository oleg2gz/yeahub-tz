import { useCallback, useRef } from 'react'
import { useSearchParams } from 'react-router'

export type ParamsUpdates = Record<string, string | null>
export type HandleOptions = { replace?: boolean }

export function useHandleSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams()
  const setSearchParamsRef = useRef(setSearchParams)
  setSearchParamsRef.current = setSearchParams

  const search = useCallback((updates: ParamsUpdates, opts?: HandleOptions) => {
    setSearchParamsRef.current(
      (prev) => {
        const sp = new URLSearchParams(prev)

        for (const [key, value] of Object.entries(updates)) {
          if (value === null) {
            sp.delete(key)
          } else {
            sp.set(key, value)
          }
        }
        return sp
      },
      { replace: opts?.replace ?? false },
    )
  }, [])

  return [searchParams, search] as const
}
