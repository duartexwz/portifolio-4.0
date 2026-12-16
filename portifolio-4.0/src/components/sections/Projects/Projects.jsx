import { m } from 'motion/react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import { useNavigate, Link } from 'react-router-dom'
import NotchedProjectCard from '../../ui/NotchedProjectCard/NotchedProjectCard'
import Navbar from '../../../components/layout/Navbar/Navbar'
import './Projects.css'

export function Projects() {
  const { PROJECTS } = useMayckon()
  const reduceMotion = useReduce()
  const navigate = useNavigate()

  const projetos = PROJECTS?.items? ?? []

  return (
    <>
      <Navbar />
      <section id="projetos" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="projetos-title">
        <div className="ea-wrap">
          <div className="ea-projects-head">
            <div className="ea-section-head">
              <div className="mb-10">
                <Link
                  to="/#top"
                  className="inline-flex items-center gap-2 font-ea-mono text-xs uppercase tracking-wider text-ea-muted hover:text-ea-accent transition-colors"
                >
                  <span aria-hidden="true">←</span>
                  <span>Voltar aos início</span>
                </Link>
              </div>
              <p className="ea-eyebrow">{PROJECTS.eyebrow}</p>
              <h2 id="projetos-title" className="ea-section-title font-ea-display">{PROJECTS.title}</h2>
              <p className="ea-section-desc">{PROJECTS.description}</p>
            </div>
          </div>

          <div className="ea-projects-grid">
            {projetos.map((project, index) => (
              <m.div
                key={project.title}
                initial={{ opacity: 0, transform: 'translateY(18px)' }}
                whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={reveal(reduceMotion, index * 0.08, 0.8)}
              >
                <NotchedProjectCard
                  href={`/projeto/${project.slug}`}
                  title={project.title}
                  description={project.resumo}
                  image={project.image}
                  imageAlt={`${project.title} - projeto desenvolvido por Mayckon Duarte`}
                  badge={project.categoria}
                  tags={project.tecnologias}
                  surface="var(--color-ea-page)"
                  onClick={(e) => {
                    navigate(`/projeto/${project.slug}`)
                    e.preventDefault()
                  }}
                />
              </m.div>
            ))}
          </div>
        </div>
      </section >
    </>
  )
}

export default Projects