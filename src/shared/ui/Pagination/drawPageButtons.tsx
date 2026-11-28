export function drawPageButtons(
  pages: number,
  pageBtns: React.JSX.Element[],
  current: number,
) {
  if (pages <= 7) return pageBtns

  const result: React.JSX.Element[] = []
  const firstPage = pageBtns[0]
  const lastPage = pageBtns[pages - 1]

  if (current <= 4) {
    result.push(...pageBtns.slice(0, 5))
    result.push(<span key="ellipsis-end">...</span>)
    result.push(lastPage)
    return result
  }

  if (current >= pages - 3) {
    result.push(firstPage)
    result.push(<span key="ellipsis-start">...</span>)
    result.push(...pageBtns.slice(-5))
    return result
  }

  result.push(firstPage)
  result.push(<span key="ellipsis-start">...</span>)
  result.push(...pageBtns.slice(current - 3, current + 2))
  result.push(<span key="ellipsis-end">...</span>)
  result.push(lastPage)

  return result
}
