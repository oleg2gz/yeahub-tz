import { useState } from 'react'

import { IconWrapper } from '@/shared/assets'
import { ChevronUpDownIcon } from './ChevronUpDownIcon'
import s from './Accordion.module.css'

import type { ReactNode } from 'react'

type AccordionBaseItem = {
  id: number | string
  title: string
}

type AccordionProps<T extends AccordionBaseItem> = {
  items: T[]
  renderContent: (item: T) => ReactNode
}

export function Accordion<T extends AccordionBaseItem>({
  items,
  renderContent,
}: AccordionProps<T>) {
  const [openId, setOpenId] = useState<number | string | null>(null)

  return (
    <div className={s.accordionList}>
      {items.map((item) => {
        const isOpen = openId === item.id

        return (
          <div
            key={item.id}
            className={`${s.accordionItem} ${isOpen ? s.isOpen : ''}`}
          >
            <button
              className={s.accordionHeader}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <div className={s.accordionTitleWrap}>
                <span className={s.bullet} />
                <span className={s.accordionTitle}>{item.title}</span>
              </div>

              <IconWrapper>
                <ChevronUpDownIcon color="var(--brand-color)" isOpen={isOpen} />
              </IconWrapper>
            </button>

            {isOpen && renderContent(item)}
          </div>
        )
      })}
    </div>
  )
}
