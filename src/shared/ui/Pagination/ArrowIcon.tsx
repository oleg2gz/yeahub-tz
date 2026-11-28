import type { SVGProps } from 'react'

export type SVGImageProps = {
  size?: number | string
  color?: string
} & SVGProps<SVGSVGElement>

export type ArrowIconProps = {
  isRight?: boolean
} & SVGImageProps

export function ArrowIcon({
  isRight = false,
  size = 28,
  color,
  className,
  style,
  ...props
}: ArrowIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ color, ...style }} // Allows override via prop, or falls back to CSS
      {...props}
    >
      {isRight ? (
        <>
          <rect
            x="0.5"
            y="-0.5"
            width="27"
            height="27"
            rx="13.5"
            transform="matrix(1 1.74846e-07 1.74846e-07 -1 8.74228e-08 27)"
            stroke="currentColor"
          />
          <path
            d="M15.2247 19.4419C15.4688 19.686 15.8645 19.686 16.1086 19.4419L21.1086 14.4419C21.3527 14.1979 21.3527 13.8021 21.1086 13.5581L16.1086 8.55806C15.8645 8.31398 15.4688 8.31398 15.2247 8.55806C14.9806 8.80214 14.9806 9.19787 15.2247 9.44194L19.1578 13.375L7.33331 13.375C6.98814 13.375 6.70831 13.6548 6.70831 14C6.70831 14.3452 6.98814 14.625 7.33331 14.625L19.1578 14.625L15.2247 18.5581C14.9806 18.8021 14.9806 19.1979 15.2247 19.4419Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="currentColor"
          />
        </>
      ) : (
        <>
          <rect
            x="0.5"
            y="0.5"
            width="27"
            height="27"
            rx="13.5"
            stroke="currentColor"
          />
          <path
            d="M12.7753 8.55806C13.0194 8.80214 13.0194 9.19786 12.7753 9.44194L8.84223 13.375H20.6667C21.0119 13.375 21.2917 13.6548 21.2917 14C21.2917 14.3452 21.0119 14.625 20.6667 14.625H8.84223L12.7753 18.5581C13.0194 18.8021 13.0194 19.1979 12.7753 19.4419C12.5312 19.686 12.1355 19.686 11.8914 19.4419L6.8914 14.4419C6.64732 14.1979 6.64732 13.8021 6.8914 13.5581L11.8914 8.55806C12.1355 8.31398 12.5312 8.31398 12.7753 8.55806Z"
            fillRule="evenodd"
            clipRule="evenodd"
            fill="currentColor"
          />
        </>
      )}
    </svg>
  )
}
