import { m } from 'motion/react'
import { reveal, useReduce } from '../../../context/MayckonContext'
import './Contact.css'

const SERVICOS = [
  { value: 'sites-landing-pages', label: 'Sites & Landing Pages' },
  { value: 'sistemas-web-sob-medida', label: 'Sistemas Web Sob Medida' },
  { value: 'desenvolvimento-de-apis', label: 'Desenvolvimento de APIs' },
  { value: 'automacoes-em-python', label: 'Automações em Python' },
]

export function ContactForm() {
  const reduceMotion = useReduce()

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const nome = formData.get('nome') || ''
    const email = formData.get('email') || ''
    const tipoProjeto = formData.get('tipo_projeto') || ''
    const telefone = formData.get('telefone') || ''
    const mensagem = formData.get('mensagem') || ''

    const textoMensagem = `Olá Mayckon, estava dando uma olhada no seu portifólio e gostaria de fazer um orçamento.\n\nNome: ${nome}\nE-mail: ${email}\nTipo de projeto: ${tipoProjeto}\nTelefone: ${telefone}\nMensagem: ${mensagem}`

    const url = `https://wa.me/5561984092729?text=${encodeURIComponent(textoMensagem)}`
    window.open(url, '_blank')
  }

  return (
    <m.form
      onSubmit={handleSubmit}
      className="ea-contact-form"
      initial={{ opacity: 0, transform: 'translateY(18px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={reveal(reduceMotion, 0.15, 0.9)}
    >
      <h3 className="ea-contact-form-title font-ea-display">Solicitar orçamento</h3>
      <p className="ea-contact-form-desc text-ea-muted">
        Preencha os campos abaixo e entrarei em contato pelo WhatsApp.
      </p>

      <div className="ea-contact-form-grid">
        <div className="ea-contact-form-field">
          <label className="ea-contact-form-label">Nome completo</label>
          <input
            name="nome"
            type="text"
            required
            className="ea-contact-form-input"
            placeholder="Seu nome"
          />
        </div>

        <div className="ea-contact-form-field">
          <label className="ea-contact-form-label">E-mail</label>
          <input
            name="email"
            type="email"
            required
            className="ea-contact-form-input"
            placeholder="seu@email.com"
          />
        </div>

        <div className="ea-contact-form-field">
          <label className="ea-contact-form-label">Telefone</label>
          <input
            name="telefone"
            type="tel"
            required
            className="ea-contact-form-input"
            placeholder="(11) 99999-9999"
          />
        </div>

        <div className="ea-contact-form-field">
          <label className="ea-contact-form-label">Tipo de projeto</label>
          <select name="tipo_projeto" required className="ea-contact-form-select">
            <option value="" disabled hidden>
              Selecione uma opção
            </option>
            {SERVICOS.map((servico) => (
              <option key={servico.value} value={servico.label}>
                {servico.label}
              </option>
            ))}
          </select>
        </div>

        <div className="ea-contact-form-field ea-contact-form-field-full">
          <label className="ea-contact-form-label">Sua mensagem</label>
          <textarea
            name="mensagem"
            required
            rows="4"
            className="ea-contact-form-textarea"
            placeholder="Conte brevemente sobre o projeto que deseja desenvolver"
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        className="ea-contact-form-submit"
      >
        Enviar via WhatsApp <span aria-hidden>→</span>
      </button>
    </m.form>
  )
}

export default ContactForm
