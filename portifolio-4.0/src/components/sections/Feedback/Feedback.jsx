import { m } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { useFeedbacks } from '../../../hooks/useFeedbacks'
import './Feedback.css'

export function Feedback({ limit = 3, showAll = false }) {
  const { feedbacks, loading, error } = useFeedbacks()
  const navigate = useNavigate()

  const exibidos = showAll ? feedbacks : feedbacks.slice(0, limit)
  const temMais = feedbacks.length > (showAll ? feedbacks.length : limit)

  if (loading) {
    return (
      <section id="feedback" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="feedback-title">
        <div className="ea-wrap">
          <div className="ea-section-head">
            <p className="ea-eyebrow">Feedback</p>
            <h2 id="feedback-title" className="ea-section-title font-ea-display">O que dizem sobre meu trabalho</h2>
          </div>
          <div className="ea-feedbacks-skeleton">
            {[1, 2, 3].map((i) => (
              <div key={i} className="ea-feedback-skeleton" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="feedback" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="feedback-title">
      <div className="ea-wrap">
        <div className="ea-section-head">
          <p className="ea-eyebrow">Feedback</p>
          <h2 id="feedback-title" className="ea-section-title font-ea-display">O que dizem sobre meu trabalho</h2>
          <p className="ea-section-desc">
            Avaliações reais de clientes sobre os sites, sistemas e landing pages que desenvolvi.
          </p>
        </div>

        {feedbacks.length === 0 ? (
          <p className="ea-feedback-vazio">
            {error
              ? 'Não foi possível carregar os feedbacks no momento.'
              : 'Ainda não há feedbacks exibidos.'}
          </p>
        ) : (
          <div className="ea-feedbacks-grid">
            {exibidos.map((item) => (
              <m.div
                key={item.id || item.created_at}
                className="ea-feedback-card"
                initial={{ opacity: 0, transform: 'translateY(18px)' }}
                whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                viewport={{ once: true, margin: '-10% 0px' }}
              >
                <div className="ea-feedback-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`ea-feedback-star ${star <= item.avaliacao ? 'ea-feedback-star-filled' : ''}`}
                      aria-hidden
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="ea-feedback-quote">{item.comentario || item.texto || item.quote || ''}</p>
                <div className="ea-feedback-author">
                  <strong>{item.nome || item.cliente || 'Cliente'}</strong>
                  {item.cargo || item.funcao && <span className="ea-feedback-role">· {item.cargo || item.funcao}</span>}
                </div>
                {item.projeto_slug && (
                  <span className="ea-feedback-project">{item.projeto_slug}</span>
                )}
              </m.div>
            ))}
          </div>
        )}

        {!showAll && temMais && (
          <div className="ea-feedback-cta">
            <button
              type="button"
              className="ea-btn-pill"
              onClick={() => {
                navigate('/feedbacks')
              }}
            >
              <span className="ea-btn-pill-label">Ver todos os feedbacks</span>
              <span className="ea-btn-pill-icon" aria-hidden="true">↗</span>
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default Feedback
