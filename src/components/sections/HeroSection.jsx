import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Independent creative studio · Available worldwide
        </p>
        <h1>
          We make brands
          <br />
          hard to <em>ignore.</em>
        </h1>
        <p className="hero-description">
          Oddora is a design and development studio turning ambitious ideas into
          distinctive digital experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            <span>Explore our work</span>
            <span className="button-arrow" aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-card">
          <Image
            className="hero-card-image"
            src="/images/hero-creative.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 68vw, (max-width: 960px) 38vw, 28vw"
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

      <a className="scroll-note" href="#services">
        <span>Scroll to discover</span>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}
