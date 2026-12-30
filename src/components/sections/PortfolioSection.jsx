'use client'

import Image from 'next/image'
import { projects } from '../../data/content'

export default function PortfolioSection() {
  return (
    <section className="section portfolio" id="work" data-reveal>
      <div className="section-heading portfolio-heading">
        <div>
          <p className="eyebrow">02 / Selected work</p>
          <h2>Built to stand<br /><em>apart.</em></h2>
        </div>
        <p>Selected partnerships with ambitious teams who believe in the power of thoughtful design.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project project-${project.color}`} key={project.name}>
            <div className="project-image">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 700px) 92vw, 45vw"
              />
              <span className="project-mark">{project.mark}</span>
              <span className="project-decor" />
              <span className="project-open" aria-hidden="true">↗</span>
            </div>
            <div className="project-meta">
              <h3>{project.name}</h3>
              <p>{project.type}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
