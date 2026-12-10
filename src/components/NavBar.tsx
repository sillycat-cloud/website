import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'
import { useI18n } from '../i18n/I18nProvider'
import logoLight from '../assets/logo-light.png'
import logoDark from '../assets/logo-dark.png'
import LanguageSwitcher from './LanguageSwitcher'

export default function NavBar() {
  const { isDark, setIsDark } = useTheme()
  const { t } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const logo = isDark ? logoDark : logoLight
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="sc-nav">
      <Link to="/" className="sc-nav-brand" onClick={closeMenu}>
        <img src={logo} alt="SillyCat Cloud logo" />
        <span className="sc-nav-word">
          sillycat<span className="sc-nav-dot">.</span>cloud
        </span>
        <span className="sc-nav-tag">{t('nav.beta')}</span>
      </Link>
      <div id="sc-nav-links" className={`sc-nav-links ${menuOpen ? 'is-open' : ''}`}>
        <NavLink to="/" end onClick={closeMenu}>{t('nav.home')}</NavLink>
        <NavLink to="/how-it-works" onClick={closeMenu}>{t('nav.how')}</NavLink>
        <NavLink to="/about" onClick={closeMenu}>{t('nav.about')}</NavLink>
        <Link to="/#faq" onClick={closeMenu}>{t('nav.faq')}</Link>
        <a href="https://discord.gg/sZxmbu4ZrG" target="_blank" rel="noreferrer">{t('nav.discord')}</a>
      </div>
      <div className="sc-nav-actions">
        <LanguageSwitcher />
        <button
          className="sc-theme-btn"
          onClick={() => setIsDark(!isDark)}
          aria-label={t('nav.themeAriaLabel')}
        >
          <span>{isDark ? '☀️' : '🌙'}</span>
          <span>{isDark ? t('nav.themeLight') : t('nav.themeDark')}</span>
        </button>
        <button
          className="sc-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="sc-nav-links"
        >
          {menuOpen ? t('nav.menuClose') : t('nav.menu')}
        </button>
      </div>
    </nav>
  )
}
