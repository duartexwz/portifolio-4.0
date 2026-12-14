import { m } from 'motion/react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import './PrivacyPolicy.css'

export default function PrivacyPolicy() {
  const { REDUCED } = useMayckon()
  const reduceMotion = useReduce()

  const privacyPolicy = {
    title: "Política de Privacidade",
    eyebrow: "Privacidade",
    description:
      "Esta política de privacidade descreve como coletamos, usamos e protegemos suas informações quando você visita nosso portfólio.",
    lastUpdated: "14 de dezembro de 2026",
  }

  return (
    <section id="politica-de-privacidade" className="ea-section bg-ea-page text-ea-ink">
      <div className="ea-wrap">
        <div className="ea-section-head">
          <p className="ea-eyebrow">{privacyPolicy.eyebrow}</p>
          <h2 className="ea-section-title font-ea-display" id="politica-de-privacidade-title">
            {privacyPolicy.title}
          </h2>
          <p className="ea-section-desc">{privacyPolicy.description}</p>
        </div>

        <div className="ea-privacy-timeline">
          <div className="ea-timeline-item">
            <span className="ea-timeline-dot" />
            <div className="ea-timeline-content">
              <h3>1. Informações que coletamos</h3>
              <p>
                Coletamos apenas as informações que você voluntariamente fornece através de formulários de contato, como nome e e-mail. Não coletamos dados pessoais sensíveis automaticamente.
              </p>
            </div>
          </div>

          <div className="ea-timeline-item">
            <span className="ea-timeline-dot" />
            <div className="ea-timeline-content">
              <h3>2. Cookies</h3>
              <p>
                Utilizamos cookies essenciais para o funcionamento do site e, com o seu consentimento,
                cookies de análise (Google Analytics) para entender como o portfólio é acessado e melhorar
                a experiência do usuário.
              </p>
            </div>
          </div>

          <div className="ea-timeline-item">
            <span className="ea-timeline-dot" />
            <div className="ea-timeline-content">
              <h3>3. Google Analytics</h3>
              <p>
                Utilizamos o Google Analytics para coletar informações sobre como os visitantes
                utilizam o nosso site. Essas informações incluem páginas visitadas, tempo de
                permanência e fontes de tráfego, tudo de forma anônima.
              </p>
            </div>
          </div>

          <div className="ea-timeline-item">
            <span className="ea-timeline-dot" />
            <div className="ea-timeline-content">
              <h3>4. Segurança</h3>
              <p>
                Implementamos medidas de segurança para proteger suas informações pessoais contra
                acesso não autorizado, alteração ou destruição indevida.
              </p>
            </div>
          </div>

          <div className="ea-timeline-item">
            <span className="ea-timeline-dot" />
            <div className="ea-timeline-content">
              <h3>5. Seus direitos</h3>
              <p>
                Você tem o direito de solicitar acesso, correção ou exclusão de suas informações
                pessoais. Entre em contato conosco em mayckonkennedy877@gmail.com para exercer esses direitos.
              </p>
            </div>
          </div>

          <div className="ea-timeline-item">
            <span className="ea-timeline-dot" />
            <div className="ea-timeline-content">
              <h3>6. Alterações a esta política</h3>
              <p>
                Podemos atualizar esta política de privacidade de tempos em tempos. Recomendamos
                que revise esta página periodicamente para estar ciente de quaisquer alterações.
              </p>
            </div>
          </div>
        </div>

        <div className="ea-privacy-contact">
          <p>
            Se você tiver alguma dúvida sobre esta política de privacidade, pode nos contactar
            em <a href="mailto:mayckonkennedy877@gmail.com">mayckonkennedy877@gmail.com</a>.
          </p>
        </div>
      </div>
    </section>
  )
}