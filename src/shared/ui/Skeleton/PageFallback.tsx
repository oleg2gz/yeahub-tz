import { Skeleton } from './Skeleton'

import s from './PageFallback.module.css'

export function PageFallback() {
  return (
    <main className={s.main}>
      <div className={s.card}>
        <Skeleton width="45%" height="32px" style={{ marginBottom: '24px' }} />
        <Skeleton width="100%" height="18px" style={{ marginBottom: '10px' }} />
        <Skeleton width="97%" height="18px" style={{ marginBottom: '10px' }} />
        <Skeleton width="92%" height="18px" style={{ marginBottom: '10px' }} />
        <Skeleton width="60%" height="18px" />
      </div>
    </main>
  )
}
