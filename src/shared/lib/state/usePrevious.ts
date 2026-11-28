import { useCallback, useRef } from 'react'

export function usePrevious(value: string) {
  const currentRef = useRef(value)
  const previousRef = useRef<string>('')

  const setSame = useCallback(() => {
    previousRef.current = currentRef.current
  }, [])

  if (currentRef.current !== value) {
    previousRef.current = currentRef.current
    currentRef.current = value
  }

  return [previousRef.current, setSame] as const
}
