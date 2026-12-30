export default function Logo({ className = '' }) {
  return (
    <a className={`logo ${className}`} href="#home" aria-label="Oddora home">
      <svg
        className="logo-mark"
        viewBox="0 0 74 74"
        aria-hidden="true"
      >
        <path
          d="M37 8a29 29 0 1 0 27 40l-8-4a20 20 0 1 1-13-27l-3-8A29 29 0 0 0 37 8Z"
          fill="currentColor"
        />
        <path
          d="M9 61C27 34 50 22 68 18 47 28 29 44 9 61Z"
          fill="currentColor"
        />
        <path
          d="M56 2c1.8 8.2 4.8 11.2 13 13-8.2 1.8-11.2 4.8-13 13-1.8-8.2-4.8-11.2-13-13 8.2-1.8 11.2-4.8 13-13Z"
          fill="var(--lime)"
        />
      </svg>
      <span className="logo-text">
        <span className="logo-wordmark">ODDORA</span>
        <span className="logo-tagline">DESIGN · CREATE · GROW</span>
      </span>
    </a>
  )
}
