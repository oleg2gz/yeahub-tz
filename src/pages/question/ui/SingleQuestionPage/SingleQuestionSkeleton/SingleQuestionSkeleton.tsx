import { Skeleton } from '@/shared/ui'

import styles from './SingleQuestionSkeleton.module.css'

export function SingleQuestionSkeleton() {
  return (
    <main className={styles.main}>
      <div className={styles.contentWrapper}>
        {/* LEFT COLUMN */}
        <div className={styles.mainColumn}>
          {/* Hero Card */}
          <div className={`${styles.card} ${styles.heroCard}`}>
            <Skeleton
              width="120px"
              height="120px"
              className={styles.heroImage}
            />
            <div className={styles.heroContent}>
              {/* Grouped in a flex container for the title gap */}
              <div className={styles.heroText}>
                <Skeleton width="70%" height="32px" />
                <Skeleton width="50%" height="20px" />
              </div>
            </div>
          </div>

          {/* Short Answer Card */}
          <div className={styles.card}>
            <Skeleton
              width="180px"
              height="28px"
              style={{ marginBottom: '20px' }}
            />

            <div className={styles.textLines}>
              {/* Increased height to 18px */}
              <Skeleton width="100%" height="18px" />
              <Skeleton width="98%" height="18px" />
              <Skeleton width="95%" height="18px" />
              <Skeleton width="40%" height="18px" />
            </div>
          </div>

          {/* Detailed Answer Card */}
          <div className={styles.card}>
            <Skeleton
              width="220px"
              height="28px"
              style={{ marginBottom: '20px' }}
            />

            <div className={styles.textLines}>
              {/* Increased height to 18px */}
              <Skeleton width="100%" height="18px" />
              <Skeleton width="95%" height="18px" />
              <Skeleton width="100%" height="18px" />
              <Skeleton width="90%" height="18px" />
              <Skeleton width="100%" height="18px" />
              <Skeleton width="85%" height="18px" />
            </div>

            <div className={styles.textLines} style={{ marginTop: '20px' }}>
              <Skeleton width="100%" height="18px" />
              <Skeleton width="60%" height="18px" />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (SIDEBAR) */}
        <div className={styles.sidebarColumn}>
          <div className={styles.sidebarCard}>
            {/* Level Filter Skeleton */}
            <Skeleton
              width="100px"
              height="20px"
              style={{ marginBottom: '12px' }}
            />
            <div className={styles.pillRow} style={{ marginBottom: '20px' }}>
              <Skeleton width="90px" height="40px" />
              <Skeleton width="90px" height="40px" />
            </div>

            {/* Skills Filter Skeleton */}
            <Skeleton
              width="120px"
              height="20px"
              style={{ marginBottom: '12px' }}
            />
            <div className={styles.pillRow} style={{ marginBottom: '8px' }}>
              <Skeleton width="100px" height="40px" />
              <Skeleton width="110px" height="40px" />
            </div>
            <div className={styles.pillRow} style={{ marginBottom: '20px' }}>
              <Skeleton width="90px" height="40px" />
            </div>

            {/* Keywords Skeleton */}
            <Skeleton
              width="130px"
              height="20px"
              style={{ marginBottom: '12px' }}
            />
            <div className={styles.pillRow}>
              <Skeleton width="80px" height="20px" />
              <Skeleton width="100px" height="20px" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
