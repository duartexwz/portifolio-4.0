import { m } from 'motion/react'
import { reveal, useMayckon, useReduce } from '../../../context/MayckonContext'
import './TermsOfUse.css'

export default function TermsOfUse() {
  const { REDUCED } = useMayckon()
  const reduceMotion = useReduce()

  const termsOfUse = {
    title: "Termos de Uso",
    eyebrow: "Termos",
    description:
      "Estes termos de uso regem o acesso e o uso do nosso portfólio. Ao acessar ou usar o site, você concorda em estar vinculado a estes termos.",
    lastUpdated: "14 de dezembro de 2026",
  }

  return (
    <section id="termos-de-uso" className="ea-section bg-ea-page text-ea-ink">
      <div className="ea-wrap">
        <div className="ea-section-head">
          <p className="ea-eyebrow">{termsOfUse.eyebrow}</p>
          <h2 className="ea-section-title font-ea-display" id="termos-de-uso-title">
            {termsOfUse.title}
          </h2>
          <p className="ea-section-desc">{termsOfUse.description}</p>
        </div>

        <div className="ea-terms-conditions">
          <div className="ea-terms-section">
            <h3>1. Aceite destes Termos</h3>
            <p>
              Ao acessar e usar este portfólio (https://mayckondev.vercel.app), você concorda em
              estar vinculado aos seguintes termos de uso. Se não concordar com algum destes termos,
              por favor não use o nosso site.
            </p>
          </div>

          <div className="ea-terms-section">
            <h3>2. Uso do Site</h3>
            <p>
              Este portfólio é operado por Mayckon Duarte. Em todo o site, os termos "nós", "nosso"
              e "nos" referem-se a Mayckon Duarte. Mayckon Duarte oferece este site, incluindo todas
              as informações, ferramentas e serviços disponíveis neste site, condicionado à sua aceitação
              dos presentes termos de uso.
            </p>
          </div>

          <div className="ea-terms-section">
            <h3>3. Conteúdo do Site</h3>
            <p>
              Todo o conteúdo incluído neste portfólio, tais como texto, gráficos, logotipos, imagens
              e software, é de propriedade de Mayckon Duarte ou de seus licenciadores e está protegido
              pelas leis aplicáveis de propriedade intelectual.
            </p>
          </div>

          <div className="ea-terms-section">
            <h3>4. Links de Terceiros</h3>
            <p>
              Nosso site pode conter links para sites de terceiros que não são propriedade de Mayckon
              Duarte. Links para sites de terceiros são fornecidos apenas para sua conveniência. Não
              analisamos o conteúdo desses sites vinculados e não somos responsáveis pelo conteúdo ou
              pelas práticas de privacidade de sites de terceiros.
            </p>
          </div>

          <div className="ea-terms-section">
            <h3>5. Rescisão</h3>
            <p>
              Mayckon Duarte reserva-se o direito de rescindir seu acesso ao nosso site a qualquer
              momento, por qualquer motivo, sem aviso prévio. Se desejar rescindir estes Termos de Uso,
              você pode simplesmente deixar de usar o site.
            </p>
          </div>

          <div className="ea-terms-section">
            <h3>6. Limitação de Responsabilidade</h3>
            <p>
              Não seremos responsáveis por quaisquer danos decorrentes do uso do nosso site ou da
              incapacidade de usar o mesmo. Isso inclui, mas não se limita a, danos diretos, indiretos,
              incidentais, punitivos e consequenciais de qualquer natureza.
            </p>
          </div>
        </div>

        <div className="ea-terms-contact">
          <p>
            Se você tiver alguma dúvida sobre estes Termos de Uso, pode nos contactar em
            <a href="mailto:mayckonkennedy877@gmail.com">mayckonkennedy877@gmail.com</a>.
          </p>
        </div>
      </div>
    </section>
  )
}