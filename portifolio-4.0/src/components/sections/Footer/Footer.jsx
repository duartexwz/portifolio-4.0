import { useMayckon } from '../../../context/MayckonContext'
import { Link } from 'react-router-dom'
import './Footer.css'

const isHashRoute = (href = '') => href.startsWith('#')
const isInternalRoute = (href = '') => href.startsWith('/') || isHashRoute(href)

export function Footer() {
  const { BRAND, FOOTER, SOCIAL_LINKS } = useMayckon()
  const year = new Date().getFullYear()

  const navLinks = [
    ...FOOTER.links,
    ...(FOOTER.legal?.privacyPolicy ? [{ label: 'Política de Privacidade', href: FOOTER.legal.privacyPolicy }] : []),
    ...(FOOTER.legal?.termsOfUse ? [{ label: 'Termos de Uso', href: FOOTER.legal.termsOfUse }] : []),
  ]

  return (
    <footer className="ea-footer bg-ea-page text-ea-ink" aria-label="Rodapé">
      <div className="ea-wrap">
        <div className="ea-footer-top">
          <div className="ea-footer-brand-col">
            <Link to="/" className="ea-footer-brand font-ea-display">{BRAND.name}</Link>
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
              {navLinks.map((link) => {
                const internal = isInternalRoute(link.href)
                const to = isHashRoute(link.href) ? `/${link.href}` : link.href
                return (
                  <li key={link.label}>
                    {internal ? (
                      <Link to={to} className="ea-footer-link">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="ea-footer-link">
                        {link.label}
                      </a>
                    )}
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
