import { Outlet, ScrollRestoration } from 'react-router'
import { Header } from '@/widgets/Header'
import { Footer } from '@/shared/ui'
import { useReadableURL } from '@/shared/routing'

import s from './AppLayout.module.css'

export function AppLayout() {
  useReadableURL()

  return (
    <div className={s.appWrapper}>
      <Header />

      <ScrollRestoration />
      <Outlet />

      <Footer />
    </div>
  )
}
