import { YeahubTextLogo } from '@/shared/assets'
import s from './HeaderLogo.module.css'

export function HeaderLogo() {
  return (
    <div className={s.logo}>
      <span className={s.logoIcon}>
        <img src="/assets/icons/logo.svg" alt="Лого Yeahub" />
      </span>

      <YeahubTextLogo color="inherit" size={32} />
    </div>
  )
}
