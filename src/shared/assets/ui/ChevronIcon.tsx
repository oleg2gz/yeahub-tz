import type { SVGImageProps } from '../types'

export type ChevronIconProps = {
  isRight?: boolean
} & SVGImageProps

export function ChevronIcon({
  isRight = false,
  size = 18,
  color,
  className,
  style,
  ...props
}: ChevronIconProps) {
  const points = isRight ? '9 18 15 12 9 6' : '15 18 9 12 15 6'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      style={{ color, ...style }} // Allows prop override, falls back to CSS
      {...props}
    >
      <polyline points={points}></polyline>
    </svg>
  )
}
