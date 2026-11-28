import type { SVGProps } from 'react'

type SVGImageProps = {
  size?: number | string
  color?: string
} & SVGProps<SVGSVGElement>

type ChevronUpDownIconProps = {
  isOpen: boolean
} & SVGImageProps

export function ChevronUpDownIcon({
  isOpen = false,
  size = 18,
  // color = '#64748b',
  color = 'currentColor',
  className,
  style,
  ...props
}: ChevronUpDownIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      style={{
        color,
        transition: 'transform 0.2s ease',
        transform: isOpen ? 'rotate(180deg)' : 'none', // 'none' is better than '' for React compatibility
        ...style, // allows to pass extra inline styles from the parent if needed
      }}
      {...props}
    >
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  )
}
