import { m } from 'motion/react'
import { useReduce } from '../../../context/MayckonContext'
import "./Technologies.css"
import technologiesData from '../../../data/tecnologias.json'

function HighlightedTitle({ text }) {
  const parts = text.split(/~/)

  return (
    <h2 className="ea-section-title font-ea-display">
      {parts.map((part, index) =>
        index === 1 ? (
          <span key={index} className="ea-highlight-word">
            <span className="relative z-10">{part}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 418 42"
              className="ea-highlight-underline"
              preserveAspectRatio="none"
            >
              <path
                d="M203.371.916c-26.013-2.078-76.686 1.98-114.243 8.919-37.556 6.939-78.622 17.103-122.256 28.703-43.633 11.6-4.984 14.306 43.123 7.021 48.107-7.285 93.638-16.096 146.446-17.742 52.808-1.646 105.706 5.429 158.649 14.13 52.943 8.701 105.886 19.342 158.826 29.483 52.94 10.141 52.94 10.141-11.41-19.043C371.18 14.363 322.753 5.488 281.339 2.143 239.925-1.201 203.371.916 203.371.916z"
                fill="currentColor"
              />
            </svg>
          </span>
        ) : (
          part
        )
      )}
    </h2>
  )
}

export function Technologies() {
  const reduceMotion = useReduce()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion
        ? { duration: 0 }
        : { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section id="tecnologias" className="ea-section bg-ea-page text-ea-ink">
      <div className="ea-wrap">
        {/* Header igual ao IntegrationShowcase */}
        <div className="ea-tech-showcase-head">
          <div className="max-w-xl">
            <p className="ea-eyebrow font-ea-mono">Tecnologias</p>
            <HighlightedTitle text="Compartilhando ~conhecimento~" />
            <p className="ea-section-desc mt-4">
              Experiência prática com as tecnologias que utilizei em projetos reais
            </p>
          </div>

          {/* Bloco técnico lateral (substitui a ilustração mantendo o mesmo grid 2 colunas do header) */}
          <div className="ea-tech-summary-box">
            <div className="ea-tech-summary-item">
              <span className="ea-tech-summary-num font-ea-display">
                {technologiesData.length}+
              </span>
              <span className="ea-tech-summary-label font-ea-mono">
                Tecnologias em produção
              </span>
            </div>
            <div className="ea-tech-summary-divider" />
            <div className="ea-tech-summary-item">
              <span className="ea-tech-summary-num font-ea-display">
                Full Stack
              </span>
              <span className="ea-tech-summary-label font-ea-mono">
                Front-end • Back-end • Infra
              </span>
            </div>
          </div>
        </div>

        {/* Grid limpo sem caixas pesadas — igual ao IntegrationShowcase */}
        <m.div
          className="ea-tecnologias-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {technologiesData.map((tech) => (
            <m.div
              key={tech.id}
              variants={itemVariants}
              className="ea-tech-item group"
            >
              <div className="ea-tech-icon-box">
                <img
                  src={tech.icone}
                  alt={`${tech.nome} logo`}
                  className="h-8 w-8 object-contain"
                />
              </div>

              <div className="ea-tech-content">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="ea-tech-name font-ea-display">{tech.nome}</h3>
                  <span className="ea-tech-projects font-ea-mono">
                    {tech.projetos} {tech.projetos === 1 ? 'projeto' : 'projetos'}
                  </span>
                </div>

                <p className="ea-tech-cat">{tech.categoria}</p>

                {/* Barra minimalista de domínio */}
                <div className="ea-tech-bar">
                  <div
                    className="ea-tech-bar-fill"
                    style={{ width: `${tech.porcentagem}%` }}
                  />
                </div>
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  )
}
