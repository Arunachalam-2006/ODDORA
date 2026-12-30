'use client'

import { navLinks } from '../../data/content'
import useActiveSection from '../../hooks/useActiveSection'
import useMenuToggle from '../../hooks/useMenuToggle'
import useTheme from '../../hooks/useTheme'
import Logo from '../ui/Logo'

const SECTION_IDS = ['services', 'work', 'contact']

function ThemeIcon({ theme }) {
  if (theme === 'dark') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.4 14.3A8.5 8.5 0 0 1 9.7 3.6a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  )
}

export default function Header() {
  const { menuOpen, toggleMenu, closeMenu } = useMenuToggle()
  const { theme, toggleTheme } = useTheme()
  const { activeSection, isScrolled } = useActiveSection(SECTION_IDS)

  const headerClass = [
    'site-header',
    isScrolled ? 'is-scrolled' : '',
    menuOpen ? 'is-menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="header-inner">
        <Logo />

        <nav
          id="main-navigation"
          className={menuOpen ? 'nav nav-open' : 'nav'}
          aria-label="Main navigation"
        >
          <div className="nav-links">
            {navLinks.map((link) => {
              const id = link.href.slice(1)
              const isActive = activeSection === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={isActive ? 'nav-link is-active' : 'nav-link'}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  <span className="nav-index" aria-hidden="true">{link.index}</span>
                  <span>{link.label}</span>
                </a>
              )
            })}
          </div>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            <span>Start a project</span>
            <span className="nav-cta-arrow" aria-hidden="true">↗</span>
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <ThemeIcon theme={theme} />
          </button>
          <button
            className={menuOpen ? 'menu-button is-open' : 'menu-button'}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
