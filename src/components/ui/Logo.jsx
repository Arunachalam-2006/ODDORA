export default function Logo({ className = '' }) {
  return (
    <a className={`logo ${className}`} href="#home" aria-label="Oddora home">
      oddora<span>.</span>
    </a>
  )
}
