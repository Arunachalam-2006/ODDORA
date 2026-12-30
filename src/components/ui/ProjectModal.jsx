'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previousFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (previousFocused && typeof previousFocused.focus === 'function') {
        previousFocused.focus()
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal-header">
          <div>
            <p className="eyebrow modal-eyebrow">
              {project.type} · {project.year}
            </p>
            <h3 id="project-modal-title">{project.name}</h3>
          </div>
          <button
            ref={closeButtonRef}
            className="modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="project-modal-media">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 760px) 92vw, 760px"
          />
        </div>

        <div className="project-modal-body">
          <p className="project-modal-summary">{project.summary}</p>
          <p className="project-modal-outcome">
            <strong>Focus:</strong> {project.outcome}
          </p>
          <div className="project-modal-footer">
            <ul className="modal-tags" aria-label="Project deliverables">
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              className="button button-dark"
              href="#contact"
              onClick={onClose}
            >
              <span>Start a similar project</span>
              <span className="button-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
