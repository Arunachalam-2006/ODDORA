export default function ServiceIcon({ name }) {
  if (name === 'brand') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 3.5 19.3 12.7 28.5 16l-9.2 3.3L16 28.5l-3.3-9.2L3.5 16l9.2-3.3L16 3.5Z" />
        <circle cx="25" cy="7" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === 'web') {
    return (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" rx="3" />
        <path d="M4 12h24" />
        <path d="m12 20 2.5-2.5L12 15" />
        <path d="M17.5 21h3.5" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 23 12.5 15.5l5 5L27 10" />
      <path d="M20.5 10H27v6.5" />
      <path d="M5 27h22" />
    </svg>
  )
}
