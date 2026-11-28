import { Link } from 'react-router'

import s from './Message.module.css'

type MessageProps = {
  title?: string
  message?: string
  showResetLink?: boolean
  resetTo?: string
  bare?: boolean
}

export function Message({
  title = 'Ничего не найдено',
  message = 'К сожалению, по запросу ничего не найдено. Попробуйте изменить запрос или воспользуйтесь нашими категориями.',
  showResetLink = true,
  resetTo = '.',
  bare = false,
}: MessageProps) {
  const content = (
    <>
      <h2 className={s.title}>{title}</h2>

      <p className={s.message}>{message}</p>

      {showResetLink && (
        <Link to={resetTo} className={s.link}>
          Сбросить фильтры
        </Link>
      )}
    </>
  )

  if (bare) return <div className={s.bare}>{content}</div>

  return (
    <main className={s.main}>
      <div className={s.card}>{content}</div>
    </main>
  )
}
