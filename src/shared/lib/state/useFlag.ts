import { useRef, useState } from 'react'

export function useFlag(initValue: boolean = false) {
  const [flag, setFlag] = useState(initValue)

  const api = useRef({
    up: () => setFlag(true),
    down: () => setFlag(false),
    toggle: () => setFlag((x) => !x),
  })

  return {
    flag,
    ...api.current,
  }
}
