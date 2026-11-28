import { useSearchParams } from 'react-router'
import { Pagination as UIPagination } from '@/shared/ui'

type FeaturePaginationProps = {
  total: number | undefined
  limit?: number
  current?: number
  paramName?: string
}

export function Pagination({
  total,
  limit = 10,
  current = 1,
  paramName = 'page',
}: FeaturePaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams()

  if (!total || total <= limit) return null

  const totalPages = Math.ceil(total / limit)

  const handlePageChange = (page: number) => {
    const sp = new URLSearchParams(searchParams)
    sp.set(paramName, String(page))
    setSearchParams(sp)
  }

  return (
    <UIPagination
      current={current}
      totalPages={totalPages}
      onPageChange={handlePageChange}
    />
  )
}
