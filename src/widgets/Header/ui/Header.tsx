import { Link } from 'react-router'
import { HeaderLogo } from './HeaderLogo/HeaderLogo'
import {
  BurgerMenu,
  useBurgerMenu,
  DropdownMenu,
  useDropdownMenu,
} from '@/shared/ui'
import { HEADER_MENU } from '@/shared/config'

import s from './Header.module.css'

export function Header() {
  const dropdownMenu = useDropdownMenu()
  const burgerMenu = useBurgerMenu()

  const headerNav = HEADER_MENU.map((menuItem) => (
    <Link key={menuItem.id} to={menuItem.link}>
      {menuItem.label}
    </Link>
  ))

  const mobileMenuItems = (
    <>
      <button>Вход</button>
      <button>Регистрация</button>
    </>
  )

  return (
    <header className={s.header}>
      <div className={s.headerInner}>
        <div className={s.headerLeft}>
          <HeaderLogo />

          <nav className={s.desktopNav}>{headerNav}</nav>

          <DropdownMenu
            isOpen={dropdownMenu.isOpen}
            onToggle={dropdownMenu.toggle}
            menuRef={dropdownMenu.menuRef}
          >
            {headerNav}
          </DropdownMenu>
        </div>

        <div className={s.headerRight}>
          <div className={s.authButtons}>
            <button className={s.loginBtn}>Вход</button>
            <button className={s.registerBtn}>Регистрация</button>
          </div>

          <BurgerMenu
            isOpen={burgerMenu.isOpen}
            onToggle={burgerMenu.toggle}
            btnRef={burgerMenu.btnRef}
            menuRef={burgerMenu.menuRef}
          >
            {mobileMenuItems}
          </BurgerMenu>
        </div>
      </div>
    </header>
  )
}
