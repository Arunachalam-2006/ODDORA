import { services } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const icons = ['✦', '◒', '⌘']

export default function ServicesSection() {
  return (
    <section className="section services" id="services">
      <SectionHeading label="01 / What we do">
        Good design gets noticed.<br /><em>Great design gets remembered.</em>
      </SectionHeading>
      <div className="services-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>
            <div className="service-icon" aria-hidden="true">
              <span>{icons[index]}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contact" aria-label={`Discuss ${service.title}`}>Discuss a project ↗</a>
          </article>
        ))}
      </div>
    </section>
  )
}
