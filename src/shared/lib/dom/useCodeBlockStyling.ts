import { useEffect } from 'react'

import type { RefObject } from 'react'

export function useCodeBlockStyling(
  formattedHtml: string,
  containerRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    if (!containerRef.current) return

    const preTags = containerRef.current.querySelectorAll('pre')

    preTags.forEach((pre) => {
      // Prevent double-processing
      if (pre.parentElement?.classList.contains('code-block-wrapper')) return

      const wrapper = document.createElement('div')
      wrapper.className = 'code-block-wrapper'
      pre.parentNode?.insertBefore(wrapper, pre)
      wrapper.appendChild(pre)

      const copyBtn = document.createElement('button')
      copyBtn.className = 'copy-btn'
      copyBtn.innerText = 'Копировать'

      // .onclick instead of addEventListener to prevent memory leaks in StrictMode.
      copyBtn.onclick = () => {
        const codeText =
          pre.querySelector('code')?.innerText || pre.innerText || ''

        navigator.clipboard.writeText(codeText).then(() => {
          copyBtn.innerText = 'Скопировано!'
          setTimeout(() => {
            copyBtn.innerText = 'Копировать'
          }, 2000)
        })
      }

      wrapper.appendChild(copyBtn)
    })
  }, [formattedHtml, containerRef])
}
