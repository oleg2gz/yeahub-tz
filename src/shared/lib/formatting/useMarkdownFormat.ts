import { useMemo } from 'react'
import { marked } from 'marked'
import DOMPurify from 'dompurify'

export function useMarkdownFormat(content: string): string {
  return useMemo(() => {
    if (!content) return ''

    const isMarkdown =
      /^#|\n#|\n\*\*|\n\* |\n> |```/g.test(content) || content.startsWith('#')

    let rawHtml = ''

    if (isMarkdown) {
      let cleanContent = content.trim()

      if (cleanContent.startsWith('<p>') && cleanContent.endsWith('</p>')) {
        cleanContent = cleanContent.slice(3, -4)
      }
      rawHtml = marked.parse(cleanContent) as string
    } else {
      rawHtml = content
    }

    const purifiedHtml = DOMPurify.sanitize(rawHtml)

    return cleanHtmlCodeBlocks(purifiedHtml)
  }, [content])
}

function cleanHtmlCodeBlocks(html: string): string {
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  const preTags = doc.querySelectorAll('pre')
  preTags.forEach((pre) => {
    pre.removeAttribute('style')
    pre.removeAttribute('class')
    pre.removeAttribute('id')

    const codeTag = pre.querySelector('code')

    if (codeTag) {
      // Preserve class for syntax highlighting (e.g., language-js)
      const langClass = Array.from(codeTag.classList).find((c) =>
        c.startsWith('language-'),
      )

      codeTag.removeAttribute('style')
      codeTag.removeAttribute('class')
      codeTag.removeAttribute('id')

      if (langClass) {
        codeTag.classList.add(langClass)
      }
    }
  })

  return doc.body.innerHTML
}
