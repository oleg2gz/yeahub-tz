import { useRef } from 'react'
import { useMarkdownFormat, useCodeBlockStyling } from '@/shared/lib'

import s from './FormattedContent.module.css'
import md from './MarkdownFormat.module.css'
import './CodeBlock.css'

type FormattedContentProps = {
  content: string
  className?: string
}

export function FormattedContent({
  content,
  className = '',
}: FormattedContentProps) {
  const contentContainerRef = useRef<HTMLDivElement>(null)
  const formattedHtml = useMarkdownFormat(content)

  useCodeBlockStyling(formattedHtml, contentContainerRef)

  return (
    <div
      ref={contentContainerRef}
      className={`${s.content} ${md.markdown} ${className}`}
      dangerouslySetInnerHTML={{ __html: formattedHtml }}
    />
  )
}
