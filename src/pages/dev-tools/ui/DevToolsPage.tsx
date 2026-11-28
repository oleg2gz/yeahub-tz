import { Link } from 'react-router'
import { TEST_ERRORS } from '@/shared/config'

import s from './DevToolsPage.module.css'

export function DevToolsPage() {
  return (
    <main className={s.container}>
      <div className={s.card}>
        <h1 className={s.title}>Тестирование ошибок</h1>

        <p className={s.description}>
          Эта страница предназначена для тестирования обработки ошибок (Error
          Boundaries). Нажмите на любую ссылку ниже, чтобы вызвать ошибку.
        </p>

        <div className={s.linksList}>
          {TEST_ERRORS.map((err) => (
            <Link key={err.id} to={err.link} className={s.linkItem}>
              <div>
                <div className={s.linkTitle}>{err.title}</div>
                <div className={s.linkDesc}>{err.desc}</div>
              </div>

              <span className={s.linkIcon}>&rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
