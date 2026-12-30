import { services } from '../../data/content'
import SectionHeading from '../ui/SectionHeading'
import ServiceIcon from '../ui/ServiceIcon'

export default function ServicesSection() {
  return (
    <section className="section services" id="services" data-reveal>
      <SectionHeading label="01 / What we do">
        Clear ideas.
        <br />
        <em>Useful, memorable design.</em>
      </SectionHeading>
      <div className="services-grid">
        {services.map((service, index) => (
          <article
            className={`service-card service-card-${service.key}`}
            key={service.number}
            style={{ '--card-index': index }}
          >
            <div className="service-card-top">
              <span className="service-number">{service.number}</span>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>
            <div className="service-icon" aria-hidden="true">
              <ServiceIcon name={service.icon} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="service-tags" aria-label={`${service.title} deliverables`}>
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href="#contact" aria-label={`Discuss ${service.title}`}>
              Discuss a project <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
