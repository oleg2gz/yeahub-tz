import { Link, useRouteError } from 'react-router'
import { formatError } from '@/shared/lib'

import s from './ErrorMessage.module.css'

type ErrorMessageProps = {
  title?: string
  message?: string
  showHomeLink?: boolean
}

function DevErrorDetails() {
  const routeError = useRouteError()

  if (routeError == null) {
    return null
  }

  return (
    <div className={`${s.card} ${s.devCard}`}>
      <h2 className={s.devTitle}>Детали ошибки (Production Debug)</h2>

      <pre className={s.devPre}>{formatError(routeError)}</pre>
    </div>
  )
}

export function ErrorMessageDev({
  title = 'Что-то пошло не так',
  message = 'Попробуйте обновить страницу или вернуться позже.',
  showHomeLink = true,
}: ErrorMessageProps) {
  return (
    <main className={s.main}>
      <div className={s.card}>
        <h1 className={s.title}>{title}</h1>

        <p className={s.message}>{message}</p>

        {showHomeLink && (
          <Link to="/" className={s.link}>
            Вернуться на главную
          </Link>
        )}
      </div>

      <DevErrorDetails />
    </main>
  )
}
