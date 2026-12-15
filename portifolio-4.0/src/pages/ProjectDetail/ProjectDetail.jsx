import { useParams, Link, useNavigate } from 'react-router-dom'
import InkButton from '../../components/ui/InkButton/InkButton'
import Navbar from '../../components/layout/Navbar/Navbar'
import Footer from '../../components/sections/Footer/Footer'
import projetosData from '../../data/projetos.json'
import './ProjectDetail.css'

export default function ProjectDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const projectData = projetosData.find((p) => p.slug === slug)

  if (!projectData) {
    return (
      <>
        <Navbar />
        <div className="min-h-[70vh] bg-ea-page text-ea-ink p-8 flex flex-col items-center justify-center text-center">
          <h2 className="text-2xl font-ea-display font-bold mb-3">Projeto não encontrado</h2>
          <p className="text-ea-muted mb-6">O projeto solicitado não existe ou foi removido.</p>
          <InkButton label="Voltar aos projetos" onClick={() => navigate("/projetos")} icon="up-right" />
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-ea-page text-ea-ink pb-20">
        <div className="ea-wrap pt-8 pb-12">
          {/* Botão Voltar alinhado dentro do container principal */}
          <div className="mb-10">
            <Link
              to="/projetos"
              className="inline-flex items-center gap-2 font-ea-mono text-xs uppercase tracking-wider text-ea-muted hover:text-ea-accent transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Voltar aos projetos</span>
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Coluna Esquerda (5 colunas): Imagem, Metadados e Stack */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl overflow-hidden bg-white border border-black/10 shadow-lg">
                <img
                  src={projectData.image}
                  alt={projectData.titulo}
                  className="w-full h-[340px] object-cover object-top"
                />
                <div className="px-5 py-3.5 bg-[#efe9df] border-t border-black/5 flex items-center justify-between">
                  <span className="font-ea-mono text-xs uppercase tracking-wider font-medium text-ea-ink">
                    {projectData.categoria}
                  </span>
                  <span className="font-ea-mono text-xs text-ea-accent font-semibold">
                    {projectData.status}
                  </span>
                </div>
              </div>

              {/* Resumo do Projeto */}
              <div className="bg-white rounded-2xl p-6 border border-black/10 shadow-sm">
                <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-sm">
                  <div>
                    <div className="font-ea-mono text-[11px] uppercase tracking-wider text-ea-muted mb-1">
                      Cliente
                    </div>
                    <div className="font-semibold text-ea-ink">{projectData.cliente}</div>
                  </div>
                  <div>
                    <div className="font-ea-mono text-[11px] uppercase tracking-wider text-ea-muted mb-1">
                      Ano
                    </div>
                    <div className="font-semibold text-ea-ink">{projectData.ano}</div>
                  </div>
                  <div>
                    <div className="font-ea-mono text-[11px] uppercase tracking-wider text-ea-muted mb-1">
                      Duração
                    </div>
                    <div className="font-semibold text-ea-ink">{projectData.duracao}</div>
                  </div>
                  <div>
                    <div className="font-ea-mono text-[11px] uppercase tracking-wider text-ea-muted mb-1">
                      Papel
                    </div>
                    <div className="font-semibold text-ea-ink">{projectData.papel}</div>
                  </div>
                </div>
              </div>

              {/* Tecnologias (Pílulas limpas estilo a seção de Projetos) */}
              <div>
                <h3 className="font-ea-mono text-xs uppercase tracking-wider text-ea-muted mb-3">
                  Tecnologias utilizadas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {projectData.tecnologias.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 bg-[#efe9df] text-ea-ink font-ea-mono text-xs rounded-md border border-black/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Coluna Direita (7 colunas): Título, Problema, Solução e Links */}
            <div className="lg:col-span-7">
              <p className="font-ea-mono text-xs uppercase tracking-widest text-ea-accent mb-3">
                Estudo de Caso
              </p>

              {/* !text-ea-ink garante que nenhum CSS externo esconda o H1 */}
              <h1 className="text-3xl sm:text-5xl font-ea-display font-extrabold tracking-tight !text-ea-ink leading-[1.1] mb-4">
                {projectData.titulo}
              </h1>

              <p className="text-ea-muted text-lg leading-relaxed mb-8">
                {projectData.subtitulo}
              </p>

              {/* Botões de Ação no Topo (Produção / Repositório / Figma) */}
              <div className="flex flex-wrap items-center gap-3 pb-8 mb-8 border-b border-black/10">
                {projectData.links?.producao && (
                  <InkButton
                    label="Ver projeto online"
                    href={projectData.links.producao}
                    icon="up-right"
                    target="_blank"
                  />
                )}
                {projectData.links?.repositorio && (
                  <a
                    href={projectData.links.repositorio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white text-ea-ink font-ea-mono text-xs uppercase tracking-wider hover:border-ea-accent hover:text-ea-accent transition-colors"
                  >
                    Repositório <span aria-hidden="true">↗</span>
                  </a>
                )}
                {projectData.links?.figma && (
                  <a
                    href={projectData.links.figma}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-black/15 bg-white text-ea-ink font-ea-mono text-xs uppercase tracking-wider hover:border-ea-accent hover:text-ea-accent transition-colors"
                  >
                    Figma <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>

              {/* Problema */}
              <div className="mb-8 pb-8 border-b border-black/10">
                <h2 className="text-2xl font-ea-display font-bold text-ea-ink mb-3">
                  Problema
                </h2>
                <p className="text-ea-muted leading-relaxed mb-5">
                  {projectData.problema.descricao}
                </p>

                <p className="font-ea-mono text-xs uppercase tracking-wider text-ea-ink font-semibold mb-3">
                  Pontos de dor:
                </p>
                <ul className="space-y-2.5 text-ea-muted">
                  {projectData.problema.pontosDor.map((ponto, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <svg
                        className="w-4 h-4 mt-1 shrink-0 text-ea-accent"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{ponto}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solução */}
              <div className="mb-8 pb-8 border-b border-black/10">
                <h2 className="text-2xl font-ea-display font-bold text-ea-ink mb-3">
                  Solução
                </h2>
                <p className="text-ea-muted leading-relaxed mb-5">
                  {projectData.solucao.descricao}
                </p>

                <p className="font-ea-mono text-xs uppercase tracking-wider text-ea-ink font-semibold mb-3">
                  Entregas:
                </p>
                <ul className="space-y-2.5 text-ea-muted">
                  {projectData.solucao.entregas.map((entrega, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <svg
                        className="w-4 h-4 mt-1 shrink-0 text-ea-accent"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{entrega}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metadados técnicos */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="font-ea-mono text-[11px] uppercase tracking-wider text-ea-muted mb-1">
                    Plataforma
                  </div>
                  <div className="font-medium text-ea-ink">{projectData.plataforma}</div>
                </div>
                <div>
                  <div className="font-ea-mono text-[11px] uppercase tracking-wider text-ea-muted mb-1">
                    Metodologia
                  </div>
                  <div className="font-medium text-ea-ink">{projectData.metodologia}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
