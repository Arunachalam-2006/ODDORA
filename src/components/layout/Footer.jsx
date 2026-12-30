import Logo from '../ui/Logo'

export default function Footer() {
  return (
    <footer>
      <Logo />
      <p>Independent creative studio.<br />Working everywhere.</p>
      <div className="footer-links">
        <a href="#home">Instagram ↗</a>
        <a href="#home">LinkedIn ↗</a>
        <a href="#home">Back to top ↑</a>
      </div>
      <p className="copyright">© 2026 Oddora Studio</p>
    </footer>
  )
}
