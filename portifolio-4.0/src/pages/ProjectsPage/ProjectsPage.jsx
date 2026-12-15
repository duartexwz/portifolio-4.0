import { useState } from 'react'
import { m } from 'motion/react'
import { reveal, useMayckon } from '../../context/MayckonContext'
import { Link } from 'react-router-dom'
import Navbar from '../../components/layout/Navbar/Navbar'
import projetosData from '../../data/projetos.json'
import './ProjectsPage.css'

export default function ProjectsPage() {
  const { reduceMotion } = useMayckon()
  const [projects] = useState(projetosData)

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-ea-page text-ea-ink">

      <div className="ea-wrap">
        <header className="ea-section-head mb-12">
          <p className="ea-eyebrow">Projetos</p>
          <h1 className="ea-section-title font-ea-display">Todos os projetos</h1>
          <p className="ea-section-desc max-w-lg">
            Uma seleção dos meus trabalhos mais recentes. Cada projeto foi pensado para resolver um problema real.
          </p>
        </header>

        <div className="ea-projects-grid">
          {projects.map((project, index) => (
            <m.div
              key={project.slug}
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={reveal(reduceMotion, index * 0.08, 0.8)}
            >
              <Link to={`/projeto/${project.slug}`} className="ea-project-link block group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#e8e2d9] shadow-inner mb-4">
                  <img
                    src={project.image}
                    alt={`${project.title} - projeto desenvolvido por Mayckon Duarte`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="absolute inset-x-0 top-0 flex justify-start p-4 pointer-events-none">
                    <span className="ea-project-media-badge">{project.categoria}</span>
                  </span>
                </div>
                <h3 className="ea-project-title font-ea-display mt-0 mb-2">{project.title}</h3>
                <p className="ea-project-desc text-ea-muted mb-4">{project.resumo}</p>
                <ul className="ea-project-tags flex flex-wrap gap-2 list-none p-0 m-0">
                  {project.tecnologias.slice(0, 6).map((tech) => (
                    <li key={tech} className="ea-project-tag">{tech}</li>
                  ))}
                </ul>
                <span className="mt-6 inline-block text-ea-accent font-medium uppercase tracking-wider text-xs">
                  Ver caso completo &rarr;
                </span>
              </Link>
            </m.div>
          ))}
        </div>

        <footer className="mt-16 pt-8 border-t text-ea-muted text-sm text-center">
          <p>Mayckon Duarte &middot; Desenvolvedor Full-Stack</p>
        </footer>
      </div>
    </section>
    </>
  )
}
