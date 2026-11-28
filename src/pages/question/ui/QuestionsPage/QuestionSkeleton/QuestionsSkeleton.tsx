import { Skeleton } from '@/shared/ui'

import styles from './QuestionsSkeleton.module.css'

export function QuestionsSkeleton() {
  return (
    <main className={styles.main}>
      <div className={styles.contentWrapper}>
        {/* LEFT COLUMN: Questions List */}
        <div className={styles.questionsColumn}>
          {/* Header */}
          <div className={styles.questionsHeader}>
            <Skeleton width="280px" height="32px" />
          </div>

          {/* Accordion List Skeleton */}
          <div className={styles.accordionList}>
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className={styles.accordionRow}>
                <div className={styles.accordionLeft}>
                  <Skeleton
                    width={`${Math.random() * 30 + 50}%`}
                    height="20px"
                  />
                </div>
                <Skeleton width="16px" height="16px" />
              </div>
            ))}
          </div>

          {/* Pagination Skeleton */}
          <div className={styles.pagination}>
            <Skeleton width="32px" height="32px" borderRadius="6px" />
            <Skeleton width="32px" height="32px" borderRadius="6px" />
            <Skeleton width="32px" height="32px" borderRadius="6px" />
            <Skeleton width="32px" height="32px" borderRadius="6px" />
            <Skeleton width="32px" height="32px" borderRadius="6px" />
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar */}
        <div className={styles.sidebarColumn}>
          <div className={styles.sidebarCard}>
            {/* Search Box Skeleton */}
            <Skeleton
              width="100%"
              height="44px"
              borderRadius="12px"
              style={{ marginBottom: '24px' }}
            />

            {/* Specialization Skeleton */}
            <Skeleton
              width="120px"
              height="20px"
              style={{ marginBottom: '12px' }}
            />
            <div className={styles.pillList}>
              <Skeleton width="100%" height="40px" borderRadius="12px" />
              <Skeleton width="100%" height="40px" borderRadius="12px" />
              <Skeleton width="100%" height="40px" borderRadius="12px" />
              <Skeleton width="100%" height="40px" borderRadius="12px" />
              <Skeleton width="100%" height="40px" borderRadius="12px" />
            </div>
            <Skeleton
              width="100px"
              height="16px"
              style={{ margin: '12px 0 24px' }}
            />

            {/* Skills Skeleton */}
            <Skeleton
              width="120px"
              height="20px"
              style={{ marginBottom: '12px' }}
            />
            <div className={styles.pillListGrid}>
              <Skeleton width="80px" height="40px" borderRadius="12px" />
              <Skeleton width="100px" height="40px" borderRadius="12px" />
              <Skeleton width="90px" height="40px" borderRadius="12px" />
              <Skeleton width="110px" height="40px" borderRadius="12px" />
            </div>
            <Skeleton
              width="100px"
              height="16px"
              style={{ margin: '12px 0 24px' }}
            />

            {/* Complexity Skeleton */}
            <Skeleton
              width="140px"
              height="20px"
              style={{ marginBottom: '12px' }}
            />
            <div className={styles.pillListGrid}>
              <Skeleton width="60px" height="32px" borderRadius="8px" />
              <Skeleton width="60px" height="32px" borderRadius="8px" />
              <Skeleton width="60px" height="32px" borderRadius="8px" />
              <Skeleton width="60px" height="32px" borderRadius="8px" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
