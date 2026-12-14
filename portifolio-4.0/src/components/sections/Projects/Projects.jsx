import { m } from 'motion/react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import InkButton from '../../ui/InkButton/InkButton'
import NotchedProjectCard from '../../ui/NotchedProjectCard/NotchedProjectCard'
import './Projects.css'

export function Projects() {
  const { PROJECTS } = useMayckon()
  const reduceMotion = useReduce()
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <section id="projetos" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="projetos-title">
      <div className="ea-wrap">
        <div className="ea-projects-head">
          <div className="ea-section-head">
            <p className="ea-eyebrow">{PROJECTS.eyebrow}</p>
            <h2 id="projetos-title" className="ea-section-title font-ea-display">{PROJECTS.title}</h2>
            <p className="ea-section-desc">{PROJECTS.description}</p>
          </div>
          <div className="ea-projects-cta">
            <InkButton label={PROJECTS.cta.label} href={PROJECTS.cta.href} icon="up-right" />
          </div>
        </div>

        <div className="ea-projects-grid">
          {PROJECTS.items.map((project, index) => (
            <m.div
              key={project.title}
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={reveal(reduceMotion, index * 0.08, 0.8)}
            >
              <NotchedProjectCard
                href={project.href}
                title={project.title}
                description={project.description}
                image={project.image}
                imageAlt={`${project.title} - projeto desenvolvido por Mayckon Duarte`}
                badge={project.category}
                tags={project.tags}
                surface="var(--color-ea-page)"
                onClick={(e) => {
                  // Navigate to project detail page using hash
                  navigate(`/projeto/${project.slug}`)
                  e.preventDefault()
                }}
              />
            </m.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects