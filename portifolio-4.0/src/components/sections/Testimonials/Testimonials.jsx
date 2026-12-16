import { m } from 'motion/react'
import { QuoteIcon } from 'lucide-react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import InkButton from '../../ui/InkButton/InkButton'
import './Testimonials.css'

export function Testimonials() {
  const { TESTIMONIALS } = useMayckon()
  const reduceMotion = useReduce()

  return (
    <section id="feedbacks" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="feedbacks-title">
      <div className="ea-wrap">
        <div className="ea-testimonials-head">
          <div className="ea-section-head">
            <p className="ea-eyebrow">{TESTIMONIALS.eyebrow}</p>
            <h2 id="feedbacks-title" className="ea-section-title font-ea-display">{TESTIMONIALS.title}</h2>
            <p className="ea-section-desc">{TESTIMONIALS.description}</p>
          </div>
          <div className="ea-projects-cta">
            <InkButton label={TESTIMONIALS.cta.label} href={TESTIMONIALS.cta.href} icon="up-right" />
          </div>
        </div>

        <div className="ea-testimonials-grid">
          {TESTIMONIALS?.items?.map((item, index) => (
            <m.blockquote
              key={`${item.name}-${index}`}
              className="ea-testimonial-card"
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={reveal(reduceMotion, index * 0.08, 0.8)}
            >
              <div className="ea-testimonial-quote-mark" aria-hidden>
                <QuoteIcon strokeWidth={1.5} />
              </div>
              <p className="ea-testimonial-quote">"{item.quote}"</p>
              <footer className="ea-testimonial-footer">
                <span className="ea-testimonial-avatar" aria-hidden>
                  {item.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                </span>
                <div>
                  <cite className="ea-testimonial-name">{item.name}</cite>
                  <p className="ea-testimonial-role">{item.role}</p>
                </div>
              </footer>
            </m.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
