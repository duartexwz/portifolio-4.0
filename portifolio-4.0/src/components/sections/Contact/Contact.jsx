import { m } from 'motion/react'
import { MailIcon, MessageCircleIcon } from 'lucide-react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import InkButton from '../../ui/InkButton/InkButton'
import ContactForm from './ContactForm'
import './Contact.css'

export function Contact() {
  const { CONTACT, SOCIAL_LINKS } = useMayckon()
  const reduceMotion = useReduce()

  return (
    <section id="contato" className="ea-contact bg-ea-page text-ea-ink" aria-labelledby="contato-title">
      <div className="ea-wrap">
        <m.div
          className="ea-contact-card"
          initial={{ opacity: 0, transform: 'translateY(18px)' }}
          whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={reveal(reduceMotion, 0, 0.9)}
        >
          <div className="ea-contact-copy">
            <p className="ea-eyebrow">{CONTACT.eyebrow}</p>
            <h2 id="contato-title" className="ea-contact-title font-ea-display">{CONTACT.title}</h2>
            <p className="ea-contact-desc">{CONTACT.description}</p>
          </div>

          <div className="ea-contact-actions">
            <InkButton label={CONTACT.whatsappLabel} href={CONTACT.whatsapp} icon="up-right" target="_blank" />
            <a className="ea-contact-email" href={`mailto:${CONTACT.email}`}>
              <MailIcon aria-hidden strokeWidth={1.6} />
              <span>{CONTACT.emailLabel}</span>
            </a>
            <div className="ea-contact-meta">
              <a className="ea-contact-meta-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <span className="ea-contact-meta-sep" aria-hidden>/</span>
              <span className="ea-contact-meta-links">
                {SOCIAL_LINKS.map((link, i) => (
                  <span key={link.label}>
                    {i > 0 && <span className="ea-contact-meta-sep" aria-hidden> · </span>}
                    <a className="ea-contact-meta-link" href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
                  </span>
                ))}
              </span>
            </div>
            <p className="ea-contact-note">
              <MessageCircleIcon aria-hidden strokeWidth={1.6} />
              <span>Respondo mais rápido pelo WhatsApp.</span>
            </p>
          </div>
        </m.div>

        <ContactForm />
      </div>
    </section>
  )
}

export default Contact
