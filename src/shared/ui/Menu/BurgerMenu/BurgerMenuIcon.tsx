import type { SVGProps } from 'react'

type SVGImageProps = {
  size?: number | string
  color?: string
} & SVGProps<SVGSVGElement>

type BurgerMenuIconProps = {
  isOpen: boolean
} & SVGImageProps

export function BurgerMenuIcon({
  isOpen,
  size = 24,
  color = 'currentColor',
  className,
  style,
  ...props
}: BurgerMenuIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      style={{ color, ...style }} // Applies the color and allows overriding
      {...props}
    >
      {isOpen ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </>
      ) : (
        <>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </>
      )}
    </svg>
  )
}
