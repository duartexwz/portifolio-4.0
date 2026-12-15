import { m } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import Navbar from '../../../components/layout/Navbar/Navbar'
import './Services.css'

export function Services() {
  const { SERVICES } = useMayckon()
  const reduceMotion = useReduce()

  return (
    <>
      <section id="servicos" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="servicos-title">
      <div className="ea-wrap">
        <div className="ea-section-head">
          <p className="ea-eyebrow">{SERVICES.eyebrow}</p>
          <h2 id="servicos-title" className="ea-section-title font-ea-display">{SERVICES.title}</h2>
          <p className="ea-section-desc">{SERVICES.description}</p>
        </div>

        <div className="ea-services-grid">
          {SERVICES.items.map((item, index) => (
            <m.a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="ea-service-card"
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={reveal(reduceMotion, index * 0.08, 0.8)}
            >
              <div className="ea-service-top">
                <span className="ea-service-num font-ea-mono">{item.number}</span>
                <span className="ea-service-arrow" aria-hidden>
                  <ArrowUpRightIcon strokeWidth={1.8} />
                </span>
              </div>
              <h3 className="ea-service-title font-ea-display">{item.title}</h3>
              <p className="ea-service-desc">{item.description}</p>
              <span className="ea-service-link">Saiba mais</span>
            </m.a>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}

export default Services
