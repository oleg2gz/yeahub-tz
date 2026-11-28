import type { SVGImageProps } from '../types'

export type CopyIconProps = {
  isOpen?: boolean
  successColor?: string // Optional prop to customize the green
} & SVGImageProps

export function CopyPastIcon({
  isOpen = false,
  size = 16, // Defaults to 16
  color, // Optional override for BOTH states
  successColor = '#10b981', // Default green for the checkmark
  className,
  style,
  ...props
}: CopyIconProps) {
  // Logic for colors:
  // 1. If a 'color' prop is passed, use it for both icons.
  // 2. If 'isOpen' is true (but no color prop), use the successColor.
  // 3. If 'isOpen' is false, leave it undefined so CSS classes can control it.
  const currentColorStyle = color || (isOpen ? successColor : undefined)

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ color: currentColorStyle, ...style }}
      {...props}
    >
      {isOpen ? (
        /* Check Icon */
        <polyline points="20 6 9 17 4 12"></polyline>
      ) : (
        /* Copy Icon */
        <>
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </>
      )}
    </svg>
  )
}
