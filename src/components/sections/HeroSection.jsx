export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">Independent creative studio · Available worldwide</p>
        <h1>We make brands<br />hard to <em>ignore.</em></h1>
        <p className="hero-description">
          Oddora is a design and development studio turning ambitious ideas into
          distinctive digital experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">Explore our work <span>↘</span></a>
          <a className="text-link" href="#contact">Let&apos;s talk <span>↗</span></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-card">
          <img
            className="hero-card-image"
            src="/images/hero-creative.webp"
            alt=""
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-card-overlay" />
          <span className="card-label">Strategy · Design · Build</span>
          <div className="card-word">oddora</div>
          <span className="card-index">O / 01</span>
        </div>
        <div className="art-caption">
          <span>Ideas into impact.</span>
          <span>© 2026</span>
        </div>
      </div>
      <a className="scroll-note" href="#services">Scroll to discover <span>↓</span></a>
    </section>
  )
}
