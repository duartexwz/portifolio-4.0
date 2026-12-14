import { m } from 'motion/react'
import { useLocation, useParams } from 'react-router-dom'
import { useMayckon } from '../../context/MayckonContext'
import './ProjectDetail.css'

export default function ProjectDetail() {
  const { slug } = useParams()
  const location = useLocation()
  const { projects } = useMayckon()

  // Find project by slug from the projects data
  const projectData = projects.items.find((p) => p.slug === slug)

  if (!projectData) {
    return (
      <div className="min-h-screen bg-ea-page text-ea-ink p-8">
        <h2 className="text-2xl font-bold mb-4">Projeto não encontrado</h2>
        <p className="text-ea-muted">O projeto solicitado não existe.</p>
        <a href="#projetos" className="ink-button inline-block px-6 py-3 text-ea-ink font-medium rounded-md transition-colors hover:bg-ea-accent">Voltar aos projetos</a>
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-ea-page text-ea-ink">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <a href="#projetos" className="ink-button inline-block px-6 py-3 text-ea-ink font-medium rounded-md transition-colors mb-4">← Voltar ao portfólio</a>
          <a href="#projetos" className="text-ea-accent underline hover:text-ea-ink transition-colors">Voltar ao portfólio</a>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left side - Image and info overview */}
          <div className="space-y-6">
            {/* Project image */}
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={projectData.image}
                alt={projectData.titulo}
                className="w-full h-[400px] object-cover"
              />
              <div className="p-4 bg-ea-accent/10">
                <span className="text-sm font-medium text-ea-ink">{projectData.categoria}</span>
              </div>
            </div>

            {/* Project stats overview */}
            <div className="bg-[var(--color-ea-card)] rounded-2xl p-6 shadow-inner">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-ea-muted">Cliente</div>
                  <div className="font-medium">{projectData.cliente}</div>
                </div>
                <div>
                  <div className="text-ea-muted">Ano</div>
                  <div className="font-medium">{projectData.ano}</div>
                </div>
                <div>
                  <div className="text-ea-muted">Duração</div>
                  <div className="font-medium">{projectData.duracao}</div>
                </div>
                <div>
                  <div className="text-ea-muted">Status</div>
                  <div className="font-medium text-ea-accent">{projectData.status}</div>
                </div>
              </div>
            </div>

            {/* Technologies badges */}
            <div className="grid grid-cols-2 gap-2">
              {projectData.tecnologias.map((tech, i) => (
                <span
                  key={i}
                  className="inline-block px-3 py-1 bg-ea-accent/10 text-ea-accent text-sm rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right side - Project details */}
          <div>
            <h1 className="text-4xl font-ea-display font-bold mb-6">{projectData.titulo}</h1>

            {/* Subtitle */}
            <p className="text-ea-muted text-lg mb-8">{projectData.subtitulo}</p>

            {/* Problem section */}
            <div className="mb-8 border-b pb-8">
              <h2 className="text-2xl font-bold mb-4">Problema</h2>
              <p className="text-ea-muted mb-4">{projectData.problema.descricao}</p>
              <div>
                <p className="text-ea-muted text-sm font-medium">Pontos de dor:</p>
                <ul className="list-disc list-inside space-y-1 text-ea-muted">
                  {projectData.problema.pontosDor.map((ponto, i) => (
                    <li key={i} className="flex items-start">
                      <svg
                        className="w-3 h-3 translate-y-1 stroke-current"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {ponto}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Solution section */}
            <div className="mb-8 border-b pb-8">
              <h2 className="text-2xl font-bold mb-4">Solução</h2>
              <p className="text-ea-muted mb-6">{projectData.solucao.descricao}</p>
              <div>
                <p className="text-ea-muted text-sm font-medium">Entregas:</p>
                <ul className="list-disc list-inside space-y-2 text-ea-muted">
                  {projectData.solucao.entregas.map((entrega, i) => (
                    <li key={i} className="flex items-start">
                      <svg
                        className="w-3 h-3 translate-y-1 stroke-current"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {entrega}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Links section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-6">Links</h2>
              <div className="grid grid-cols-2 gap-4">
                {projectData.links.producao && (
                  <div>
                    <a
                      href={projectData.links.producao}
                      target="_blank"
                      rel="noreferrer"
                      className="ink-button inline-block px-4 py-2 text-ea-accent font-medium rounded-md transition-colors hover:bg-ea-accent"
                    >
                      Produção
                    </a>
                  </div>
                )}
                {projectData.links.repositorio && (
                  <div>
                    <a
                      href={projectData.links.repositorio}
                      target="_blank"
                      rel="noreferrer"
                      className="ink-button inline-block px-4 py-2 text-ea-muted font-medium rounded-md transition-colors hover:bg-ea-muted/20"
                    >
                      Repositório
                    </a>
                  </div>
                )}
                {projectData.links.figma && (
                  <div>
                    <a
                      href={projectData.links.figma}
                      target="_blank"
                      rel="noreferrer"
                      className="ink-button inline-block px-4 py-2 text-ea-muted font-medium rounded-md transition-colors hover:bg-ea-muted/20"
                    >
                      Figma
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Metadata */}
            <div className="mt-8 pt-8 border-t">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-ea-muted">Papel</div>
                  <div className="font-medium">{projectData.papel}</div>
                </div>
                <div>
                  <div className="text-ea-muted">Plataforma</div>
                  <div className="font-medium">{projectData.plataforma}</div>
                </div>
                <div>
                  <div className="text-ea-muted">Metodologia</div>
                  <div className="font-medium">{projectData.metodologia}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}