import { projects } from '../../data/content'
import PortfolioGrid from '../ui/PortfolioGrid'

export default function PortfolioSection() {
  return (
    <section className="section portfolio" id="work" data-reveal>
      <div className="section-heading portfolio-heading">
        <div>
          <p className="eyebrow">02 / Selected work</p>
          <h2>
            Built to stand
            <br />
            <em>apart.</em>
          </h2>
        </div>
        <p>
          Selected partnerships with ambitious teams who believe in the power of
          thoughtful design. Select any project to preview its scope.
        </p>
      </div>
      <PortfolioGrid projects={projects} />
    </section>
  )
}
