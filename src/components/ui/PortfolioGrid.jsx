'use client'

import { useState } from 'react'
import Image from 'next/image'
import ProjectModal from './ProjectModal'

export default function PortfolioGrid({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            className={`project project-${project.color}`}
            key={project.id}
            style={{ '--card-index': index }}
          >
            <button
              className="project-trigger"
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-label={`View ${project.name} project details`}
            >
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 760px) 92vw, 45vw"
                />
                <span className="project-mark" aria-hidden="true">{project.mark}</span>
                <span className="project-decor" aria-hidden="true" />
                <span className="project-open" aria-hidden="true">↗</span>
              </div>
              <div className="project-meta">
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <span className="project-year">{project.year}</span>
                </div>
                <p>{project.type}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  )
}
