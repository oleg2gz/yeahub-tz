import { Link } from 'react-router'

import s from './AuthorFilter.module.css'

type AuthorFilterProps = {
  username: string
}

export function AuthorFilter({ username }: AuthorFilterProps) {
  return (
    <div className={s.filterGroup}>
      <h3 className={s.filterTitle}>
        Автор:{' '}
        <Link
          to="#"
          className={s.authorLink}
          title="Найти все записи данного пользователя"
        >
          {username}
        </Link>
      </h3>
    </div>
  )
}
