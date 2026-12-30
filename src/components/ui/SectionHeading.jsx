export default function SectionHeading({ label, children, className = '' }) {
  return (
    <div className={`section-heading ${className}`}>
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
    </div>
  )
}
