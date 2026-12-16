// InkSplash.jsx
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { animate, m, useMotionTemplate, useMotionValue, useTransform } from 'motion/react'
import { EASE, DEFAULT_SPLASH, useMayckon } from '../../../context/MayckonContext'
import './InkSplash.css'

const SWEEP_EASE = [0.76, 0, 0.24, 1]
const FLOOD = { fromRadius: 70, toRadius: 760 }

export const InkSplash = ({ onOpen }) => {
  const { name: nameFromMayckon, SPLASH = DEFAULT_SPLASH } = useMayckon()
  const name = nameFromMayckon || { first: 'Mayckon', last: 'Duarte' }  const [tracing, setTracing] = useState(false)
  const [done, setDone] = useState(false)
  const openedRef = useRef(false)

  const clipId = useId()
  const wipeId = useId()
  const hole = useMotionValue(0)
  const holeEdge = useTransform(hole, (value) => value - 1)
  const maskImage = useMotionTemplate`radial-gradient(circle ${hole}px at 50% 50%, transparent ${holeEdge}px, #000 ${hole}px)`

  const open = useCallback(() => {
    if (openedRef.current) return
    openedRef.current = true
    onOpen()

    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 24
    animate(hole, radius, { duration: SPLASH.openDuration, ease: SWEEP_EASE }).then(() => setDone(true))
  }, [hole, onOpen, SPLASH.openDuration])

  useEffect(() => {
    let active = true
    const timeout = new Promise((resolve) => window.setTimeout(resolve, SPLASH.fontTimeout * 1000))
    Promise.race([document.fonts.ready, timeout]).then(() => {
      if (active) setTracing(true)
    })
    return () => { active = false }
  }, [SPLASH.fontTimeout])

  useEffect(() => {
    if (!tracing) return
    const timer = window.setTimeout(open, SPLASH.openAt * 1000)
    return () => window.clearTimeout(timer)
  }, [tracing, open, SPLASH.openAt])

  useEffect(() => {
    if (done) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', open)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', open)
    }
  }, [done, open])

  if (done) return null

  return (
    <m.div
      aria-hidden
      className='ea-splash'
      style={{ maskImage, WebkitMaskImage: maskImage }}
      onPointerDown={open}
    >
      <div className='ea-splash-center'>
        <svg viewBox='0 0 1000 420' className='ea-splash-name'>
          <defs>
            <clipPath id={wipeId}>
              <m.rect
                x={0} y={0} width={1000} height={420}
                style={{ originX: 0 }}
                initial={{ scaleX: 0 }}
                animate={tracing ? { scaleX: 1 } : undefined}
                transition={{ delay: SPLASH.drawAt, duration: SPLASH.drawDuration, ease: EASE }}
              />
            </clipPath>
            <clipPath id={clipId}>
              <m.circle
                cx={0} cy={210} r={FLOOD.fromRadius}
                initial={{ x: -260, scale: 1 }}
                animate={tracing ? { x: 500, scale: FLOOD.toRadius / FLOOD.fromRadius } : undefined}
                transition={{ delay: SPLASH.floodAt, duration: SPLASH.floodDuration, ease: SWEEP_EASE }}
              />
            </clipPath>
          </defs>

          <g clipPath={`url(#${wipeId})`} filter='url(#ea-ink-outline)' textAnchor='middle'>
            <text x={500} y={205} fontSize={130} letterSpacing='0.02em' fill='var(--color-ea-accent, #ff3b1d)'>
              {(name?.first || 'Mayckon').toUpperCase()}
            </text>
            <text x={500} y={340} fontSize={115} letterSpacing='0.02em' fill='var(--color-ea-page, #f6f4ef)'>
              {(name?.last || 'Duarte').toUpperCase()}
            </text>
          </g>

          <g clipPath={`url(#${clipId})`} textAnchor='middle'>
            <text x={500} y={205} fontSize={130} letterSpacing='0.02em' fill='var(--color-ea-accent, #ff3b1d)'>
              {(name?.first || 'Mayckon').toUpperCase()}
            </text>
            <text x={500} y={340} fontSize={115} letterSpacing='0.02em' fill='var(--color-ea-page, #f6f4ef)'>
              {(name?.last || 'Duarte').toUpperCase()}
            </text>
          </g>
        </svg>
      </div>
    </m.div>
  )
}

export default InkSplash