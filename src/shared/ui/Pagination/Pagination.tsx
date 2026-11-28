import { drawPageButtons } from './drawPageButtons'

import { ArrowIcon } from './ArrowIcon'
import s from './Pagination.module.css'

type PaginationProps = {
  current: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({
  current,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const isFirst = current <= 1
  const isLast = current >= totalPages

  const pageBtns = Array.from({ length: totalPages }, (_, index) => {
    const page = index + 1
    const isCurrent = current === page

    return (
      <button
        key={page}
        onClick={() => onPageChange(page)}
        className={`${s.pageBtn} ${isCurrent ? s.currentPageBtn : ''}`}
      >
        {page}
      </button>
    )
  })

  return (
    <div className={s.pagination}>
      {isFirst ? (
        <button
          className={s.arrowBtn}
          disabled
          aria-label="Предыдущая страница"
        >
          <ArrowIcon className={s.arrowIcon} />
        </button>
      ) : (
        <button
          className={s.arrowBtn}
          onClick={() => onPageChange(current - 1)}
          aria-label="Предыдущая страница"
        >
          <ArrowIcon className={s.arrowIcon} />
        </button>
      )}

      {drawPageButtons(totalPages, pageBtns, current)}

      {isLast ? (
        <button className={s.arrowBtn} disabled aria-label="Следующая страница">
          <ArrowIcon className={s.arrowIcon} isRight />
        </button>
      ) : (
        <button
          className={s.arrowBtn}
          onClick={() => onPageChange(current + 1)}
          aria-label="Следующая страница"
        >
          <ArrowIcon className={s.arrowIcon} isRight />
        </button>
      )}
    </div>
  )
}
