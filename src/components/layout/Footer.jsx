import { navLinks } from '../../data/content'
import Logo from '../ui/Logo'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo className="logo-on-dark" />
          <p className="footer-note">
            Independent creative studio crafting brands, websites, and digital
            campaigns for ambitious teams worldwide.
          </p>
        </div>

        <nav className="footer-column" aria-label="Footer navigation">
          <p className="footer-heading">Explore</p>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-column">
          <p className="footer-heading">Contact</p>
          <a href="mailto:hello@oddora.studio">hello@oddora.studio ↗</a>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">© 2026 Oddora Studio. All rights reserved.</p>
        <p className="copyright">Built with Next.js App Router</p>
      </div>
    </footer>
  )
}
