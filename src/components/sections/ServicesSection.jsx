import { services } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'

const icons = ['✦', '◒', '⌘']
const cardClasses = ['strategy', 'design', 'development']

export default function ServicesSection() {
  return (
    <section className="section services" id="services" data-reveal>
      <SectionHeading label="01 / What we do">
        Good design gets noticed.<br /><em>Great design gets remembered.</em>
      </SectionHeading>
      <div className="services-grid">
        {services.map((service, index) => (
          <article
            className={`service-card service-card-${cardClasses[index]}`}
            key={service.number}
            style={{ '--card-index': index }}
          >
            <div className="service-card-top">
              <span className="service-number">{service.number}</span>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="service-icon" aria-hidden="true">
              <span>{icons[index]}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a href="#contact" aria-label={`Discuss ${service.title}`}>
              Discuss a project <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
