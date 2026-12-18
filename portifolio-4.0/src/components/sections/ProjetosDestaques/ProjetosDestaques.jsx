import { m } from 'motion/react'
import { useMayckon, useReduce, reveal } from '../../../context/MayckonContext'
import { useNavigate } from 'react-router-dom'
import InkButton from '../../ui/InkButton/InkButton'
import NotchedProjectCard from '../../ui/NotchedProjectCard/NotchedProjectCard'

export default function ProjetosDestaques() {
  const { PROJECTS } = useMayckon()
  const reduceMotion = useReduce()
  const navigate = useNavigate()

  // Tags estratégicas/integrações de valor exibidas primeiro nos cards da home
  const TAGS_ESTRATEGICAS = [
    'Mercado Pago',
    'PostgreSQL',
    'Docker',
    'Supabase',
    'Correios',
    'React',
    'TypeScript',
    'Node.js',
    'Python',
    'FastAPI',
  ]

  const ordenarTecnologias = (tecnologias) => {
    const lista = [...(tecnologias ?? [])]
    return lista.sort((a, b) => {
      const ia = TAGS_ESTRATEGICAS.indexOf(a)
      const ib = TAGS_ESTRATEGICAS.indexOf(b)
      if (ia === -1 && ib === -1) return 0
      if (ia === -1) return 1
      if (ib === -1) return -1
      return ia - ib
    })
  }

  const destaqueProjects = (PROJECTS?.items ?? []).slice(0, 3)

  return (
    <section id="projetos-destaques" className="ea-section bg-ea-page text-ea-ink">
      <div className="ea-wrap">
        <div className="ea-projects-head">
          <div className="ea-section-head">
            <p className="ea-eyebrow">Projetos em destaque</p>
            <h2 className="ea-section-title font-ea-display">Seleção de projetos destacados</h2>
            <p className="ea-section-desc">Confira alguns dos nossos trabalhos mais recentes</p>
          </div>
          <div className="ea-projects-cta">
            <InkButton
              label="Ver todos os projetos"
              onClick={() => navigate("/projetos")}
              icon="up-right"
            />
          </div>
        </div>

        <div className="ea-projects-grid">
          {destaqueProjects.map((project, index) => (
            <m.div
              key={project.title}
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={reveal(reduceMotion, index * 0.1, 0.8)}
            >
              <NotchedProjectCard
                href={`/projeto/${project.slug}`}
                title={project.title}
                description={project.resumo}
                image={project.image}
                imageAlt={`${project.title} - projeto desenvolvido por Mayckon Duarte`}
                badge={project.categoria}
                tags={ordenarTecnologias(project.tecnologias)}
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
    </section>
  )
}