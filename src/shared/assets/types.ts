import type { SVGProps } from 'react'

export type SVGImageProps = {
  size?: number | string
  color?: string
} & SVGProps<SVGSVGElement>
