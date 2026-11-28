import s from './Skeleton.module.css'

import type { CSSProperties } from 'react'

type SkeletonProps = {
  width?: string | number
  height?: string | number
  borderRadius?: string | number
  className?: string
  style?: CSSProperties
  variant?: 'rect' | 'circle' | 'text'
}

export function Skeleton({
  width,
  height,
  borderRadius,
  className = '',
  style, // custom styles to merge
  variant = 'rect',
}: SkeletonProps) {
  return (
    <div
      className={`${s.skeleton} ${s[`skeleton--${variant}`]} ${className}`}
      style={{
        width: width,
        height: height,
        borderRadius: borderRadius,
        ...style,
      }}
    />
  )
}
