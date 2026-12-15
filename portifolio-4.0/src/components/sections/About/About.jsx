import { m } from 'motion/react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import InkButton from '../../ui/InkButton/InkButton'
import Navbar from '../../../components/layout/Navbar/Navbar'
import './About.css'

export function About() {
  const { ABOUT } = useMayckon()
  const reduceMotion = useReduce()

  return (
    <>
      <section id="sobre" className="ea-section bg-ea-page text-ea-ink" aria-labelledby="sobre-title">
      <div className="ea-wrap ea-about-grid">
        <m.div
          className="ea-about-media"
          initial={{ opacity: 0, transform: 'translateY(18px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={reveal(reduceMotion, 0, 0.9)}
        >
          <div className="ea-about-image-wrap">
            <img
              src={ABOUT.image.src}
              alt={ABOUT.image.alt}
              className="ea-about-image"
              loading="lazy"
              decoding="async"
            />
          </div>
        </m.div>

        <m.div
          className="ea-about-content"
          initial={{ opacity: 0, transform: 'translateY(18px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={reveal(reduceMotion, 0.1, 0.9)}
        >
          <p className="ea-eyebrow">{ABOUT.eyebrow}</p>
          <h2 id="sobre-title" className="ea-section-title font-ea-display">{ABOUT.title}</h2>
          <p className="ea-section-desc ea-about-desc">{ABOUT.description}</p>

          <dl className="ea-about-details">
            {ABOUT.details.map((item) => (
              <div key={item.label} className="ea-about-detail">
                <dt>{item.label}</dt>
                <dd>
                  {item.href ? (
                    <a href={item.href} className="ea-about-detail-link">{item.value}</a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="ea-about-actions">
            <InkButton label={ABOUT.cta.label} href={ABOUT.cta.href} icon="up-right" />
            <a className="ea-about-cv" href={ABOUT.cv.href} download>
              {ABOUT.cv.label}
            </a>
          </div>
        </m.div>
      </div>
    </section>
    </>
  )
}

export default About
