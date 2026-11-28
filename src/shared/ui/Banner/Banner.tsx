import { IconWrapper, TelegramIcon } from '@/shared/assets'
import s from './Banner.module.css'

export function Banner() {
  return (
    <div className={s.banner}>
      <IconWrapper>
        <TelegramIcon size={28} color="#6a0bff" />
      </IconWrapper>

      <p>
        Подпишись на <a href="#">Python Developer</a> в Telegram
      </p>
    </div>
  )
}
