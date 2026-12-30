'use client'

import useMenuToggle from '../../hooks/useMenuToggle'
import Logo from '../ui/Logo'

export default function Header() {
  const { menuOpen, toggleMenu, closeMenu } = useMenuToggle()

  return (
    <header className="site-header">
      <Logo />
      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project ↗</a>
      </nav>
    </header>
  )
}
