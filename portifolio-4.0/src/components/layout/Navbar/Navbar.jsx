import { m } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import { reveal, useMayckon, useIntroStarted, useReduce } from '../../../context/MayckonContext'
import InkButton from '../../ui/InkButton/InkButton'
import './Navbar.css'

const isHashRoute = (href = '') => href.startsWith('#')
const isInternalRoute = (href = '') => href.startsWith('/') || isHashRoute(href)

const isRouteActive = (href, pathname, hash) => {
  if (href === '/') return pathname === '/' && !hash
  if (isHashRoute(href)) return pathname === '/' && hash === href
  return pathname === href || pathname.startsWith(`${href}/`)
}

const NavLink = ({ label, href, step }) => {
  const { MOTION } = useMayckon()
  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const { pathname, hash } = useLocation()
  const internal = isInternalRoute(href)
  const to = isHashRoute(href) ? `/${href}` : href
  const active = isRouteActive(href, pathname, hash)

  const linkClass = `ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase ${
    active ? 'text-ea-accent' : 'text-ea-ink'
  }`

  const labelContent = (
    <span className='ea-roll'>
      <span>{label}</span>
      <span aria-hidden>{label}</span>
    </span>
  )

  return (
    <m.li
      initial={{ opacity: 0, transform: 'translateY(8px)' }}
      animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + step * 0.08, 0.8)}
    >
      {internal ? (
        <Link to={to} aria-current={active ? 'page' : undefined} className={linkClass}>
          {labelContent}
        </Link>
      ) : (
        <a href={href} aria-current={active ? 'page' : undefined} className={linkClass}>
          {labelContent}
        </a>
      )}
    </m.li>
  )
}

export const Navbar = () => {
  const { BRAND, MOTION, NAV_CTA, NAV_LINKS, NAV_STATUS } = useMayckon()
  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const { left, right } = NAV_LINKS

  return (
    <header className='ea-wrap'>
      <nav aria-label='Main' className='ea-nav'>
        <Link
          to="/"
          className='ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase'
        >
          <m.span
            className='block'
            initial={{ transform: 'translateY(105%)' }}
            animate={started ? { transform: 'translateY(0%)' } : undefined}
            transition={reveal(reduceMotion, MOTION.delays.nav, 0.9)}
          >
            {BRAND.name}
          </m.span>
        </Link>

        <m.p
          className='ea-nav-status'
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.5, 0.8)}
        >
          <span aria-hidden className='ea-nav-status-dot' />
          {NAV_STATUS.label}
          <span aria-hidden className='text-ea-accent'>•</span>
          <span className='text-ea-ink'>{NAV_STATUS.detail}</span>
        </m.p>

        <ul className='ea-nav-left'>
          {left.map((link, index) => (
            <NavLink key={link.label} {...link} step={left.length - 1 - index} />
          ))}
        </ul>

        <ul className='ea-nav-right'>
          {right.map((link, index) => (
            <NavLink key={link.label} {...link} step={index} />
          ))}
        </ul>

        <m.div
          className='ea-nav-cta'
          initial={{ opacity: 0, transform: 'translateY(8px)' }}
          animate={started ? { opacity: 1, transform: 'translateY(0px)' } : undefined}
          transition={reveal(reduceMotion, MOTION.delays.nav + 0.15 + right.length * 0.08, 0.8)}
        >
          {NAV_CTA && <InkButton label={NAV_CTA.label} href={NAV_CTA.href} icon='up-right' target='_blank' />}
        </m.div>
      </nav>
    </header>
  )
}

export default Navbar
