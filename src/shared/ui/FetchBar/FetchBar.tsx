import { useEffect, useState } from 'react'

import s from './FetchBar.module.css'

type FetchBarProps = {
  active: boolean
  delay?: number
  className?: string
}

export function FetchBar({
  active,
  delay = 200,
  className = '',
}: FetchBarProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!active) {
      setVisible(false)
      return
    }
    const t = setTimeout(() => setVisible(true), delay)

    return () => clearTimeout(t)
  }, [active, delay])

  return (
    <div
      className={`${s.bar} ${className}`}
      data-visible={visible}
      aria-hidden="true"
    />
  )
}
