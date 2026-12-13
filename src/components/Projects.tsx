import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { assetPath } from '../data/profile'
import { projects, type Project } from '../data/projects'
import ProjectDemo from './ProjectDemos'
import { Section, SectionHeading } from './Sections'

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    const panel = dialog.current
    if (selected && panel && !panel.open) {
      panel.showModal()
      panel.scrollTop = 0
      closeButton.current?.focus({ preventScroll: true })
    }
  }, [selected])

  return (
    <Section id="projects" className="projects-section">
      <SectionHeading id="projects" label="Demonstration projects" title="Selected projects" />
      <div className="project-grid">
        {projects.map((project) => (
          <motion.button
            layout="position"
            className="project-card"
            type="button"
            key={project.id}
            data-project={project.id}
            aria-haspopup="dialog"
            onClick={() => setSelected(project)}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.22 }}
          >
            <span className="project-image">
              <img src={assetPath(project.image)} width="1000" height="562" loading="lazy" alt="" />
            </span>
            <span className="project-caption">
              <span>
                <span className="project-title-line">
                  <span className="project-title">{project.name}</span>
                  <span className="project-status">{project.kind === 'Design concept' ? 'Concept' : 'Demo'}</span>
                </span>
                <span className="project-category">{project.category}</span>
              </span>
              <span className="card-open"><Plus size={18} aria-hidden="true" /></span>
            </span>
          </motion.button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.currentTarget === event.target) dialog.current?.close() }}
      >
        {selected && (
          <div className="project-dialog-inner" key={selected.id}>
            <div className="dialog-heading">
              <div>
                <p className="eyebrow section-kicker">{selected.kind}</p>
                <h2 id="project-dialog-title">{selected.name}</h2>
              </div>
              <button className="icon-button" type="button" onClick={() => dialog.current?.close()} ref={closeButton} aria-label="Close project">
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            <p className="dialog-description">{selected.description}</p>
            <img className="dialog-cover" src={assetPath(selected.image)} width="1000" height="562" alt={selected.imageAlt} />
            <ul className="tag-list">{selected.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <div className="case-notes grid gap-4 sm:grid-cols-2">
              {selected.notes.map(({ title, body }) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}
            </div>
            <ProjectDemo id={selected.id} />
          </div>
        )}
      </dialog>
    </Section>
  )
}
