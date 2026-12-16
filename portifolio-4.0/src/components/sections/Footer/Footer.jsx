import { useMayckon } from '../../../context/MayckonContext'
import { Link } from 'react-router-dom'
import './Footer.css'

const isInternalRoute = (href: string) => !href.startsWith('#') && !href.startsWith('http')

export function Footer() {
  const { BRAND, FOOTER, SOCIAL_LINKS } = useMayckon()
  const year = new Date().getFullYear()

  return (
    <footer className="ea-footer bg-ea-page text-ea-ink" aria-label="Rodapé">
      <div className="ea-wrap">
        <div className="ea-footer-top">
          <div className="ea-footer-brand-col">
            <a href={BRAND.href} className="ea-footer-brand font-ea-display">{BRAND.name}</a>
            <p className="ea-footer-note">{FOOTER.note}</p>
            <div className="ea-footer-socials">
              {SOCIAL_LINKS.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="ea-footer-social">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <nav className="ea-footer-nav" aria-label="Navegação do rodapé">
            <p className="ea-footer-nav-label">Navegação</p>
            <ul className="ea-footer-links">
              {FOOTER.links.map((link) => {
                const Comp = isInternalRoute(link.href) ? Link : 'a'
                return (
                  <li key={link.label}>
                    <Comp
                      to={isInternalRoute(link.href) ? link.href : undefined}
                      href={isInternalRoute(link.href) ? undefined : link.href}
                      className="ea-footer-link"
                    >
                      {link.label}
                    </Comp>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>

        <div className="ea-footer-bottom">
          <p className="ea-footer-copy">© {year} Mayckon Duarte. Todos os direitos reservados.</p>
          <p className="ea-footer-made">Brasília, Brasil</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
