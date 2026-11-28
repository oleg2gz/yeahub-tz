import s from './TwoColumnLayout.module.css'

import type { ReactNode } from 'react'

type TwoColumnLayoutProps = {
  children: ReactNode
}

export function TwoColumnLayout({ children }: TwoColumnLayoutProps) {
  return (
    <main className={s.main}>
      <div className={s.contentWrapper}>{children}</div>
    </main>
  )
}
