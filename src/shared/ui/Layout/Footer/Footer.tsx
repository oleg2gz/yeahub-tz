import { Link } from 'react-router'
import { FOOTER_MENU_LINKS, SOCIAL_LINKS } from '@/shared/config'

import { YeahubTextLogo } from '@/shared/assets'
import s from './Footer.module.css'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = FOOTER_MENU_LINKS.map((link) => (
    <li key={link.id}>
      <Link to={link.link}>{link.label}</Link>
    </li>
  ))

  const socialLinks = SOCIAL_LINKS.map((link) => (
    <li key={link.id}>
      <a
        href={link.link}
        aria-label={link['aria-label']}
        target="_blank"
        rel="noopener noreferrer"
        className={s.socialLink}
      >
        {link.icon}
      </a>
    </li>
  ))

  return (
    <footer className={s.footer}>
      <div className={s.footerInner}>
        {/* Top Section */}
        <div className={s.footerTop}>
          <div className={s.footerLogo}>
            <YeahubTextLogo color="#fff" size={32} />
          </div>

          <p className={s.footerSlogan}>
            Выбери, каким будет IT завтра — вместе с нами!
          </p>

          <p className={s.footerDesc}>
            Yeahub — это полностью открытый проект, призванный объединить и
            улучшить IT-сферу. Наш исходный код доступен для просмотра на
            GitHub. Дизайн проекта также открыт для ознакомления в Figma.
          </p>
        </div>

        {/* Bottom Section with border-top */}
        <div className={s.footerBottom}>
          <p className={s.footerCopyright}>&copy; {currentYear} Yeahub</p>

          <div className={s.footerBottomRight}>
            <nav aria-label="Footer links">
              <ul className={s.footerLinks}>{footerLinks}</ul>
            </nav>

            <nav aria-label="Social media links">
              <ul className={s.socialIcons}>{socialLinks}</ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
