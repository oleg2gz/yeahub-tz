import type { ReactNode } from 'react'

type IconWrapperProps = {
  children: ReactNode
  className?: string
}

export function IconWrapper({ children, className }: IconWrapperProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        lineHeight: 0,
      }}
    >
      {children}
    </span>
  )
}
