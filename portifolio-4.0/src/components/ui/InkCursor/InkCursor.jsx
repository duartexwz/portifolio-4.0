// InkCursor.jsx
import { useEffect, useRef, useState } from 'react'
import { m, useMotionValue, useSpring } from 'motion/react'
import { EASE, useMayckon } from '../../../context/MayckonContext'
import './InkCursor.css'

const TRAIL_SPRING = { stiffness: 420, damping: 34, mass: 0.5 }

const modeFor = (target) => {
  if (!(target instanceof Element)) return 'dot'
  if (target.closest('.ea-book-frame')) return 'read'
  if (target.closest('a, button')) return 'link'
  return 'dot'
}

export const InkCursor = () => {
  const [mode, setMode] = useState('dot')
  const rootRef = useRef(null)
  const modeRef = useRef('dot')

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const visible = useMotionValue(0)
  const trailX = useSpring(x, TRAIL_SPRING)
  const trailY = useSpring(y, TRAIL_SPRING)

  const { MOTION } = useMayckon()
  const { dot = 10, ring = 44, disc = 76, readLabel = 'VER' } = MOTION?.cursor || {}

  useEffect(() => {
    const hero = rootRef.current?.parentElement
    if (!hero) return

    if (getComputedStyle(hero).position === 'static') {
      hero.style.position = 'relative'
    }

    const handleMove = (event) => {
      const rect = hero.getBoundingClientRect()
      const next = modeFor(event.target)

      x.set(event.clientX - rect.left)
      y.set(event.clientY - rect.top)
      visible.set(1)

      if (next !== modeRef.current) {
        modeRef.current = next
        setMode(next)
      }
    }

    const handleLeave = () => visible.set(0)

    hero.addEventListener('pointermove', handleMove, { passive: true })
    hero.addEventListener('pointerleave', handleLeave)

    return () => {
      hero.removeEventListener('pointermove', handleMove)
      hero.removeEventListener('pointerleave', handleLeave)
    }
  }, [x, y, visible])

  return (
    <div ref={rootRef} aria-hidden className="ea-cursor-layer">
      <m.div className="ea-cursor-anchor" style={{ x: trailX, y: trailY, opacity: visible }}>
        <m.div
          className="ea-cursor-ring"
          style={{ width: ring, height: ring, left: -ring / 2, top: -ring / 2 }}
          initial={{ transform: 'scale(0.2)', opacity: 0 }}
          animate={mode === 'link' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0.2)', opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
        />
        <m.div
          className="ea-cursor-disc"
          style={{ width: disc, height: disc, left: -disc / 2, top: -disc / 2 }}
          initial={{ transform: 'scale(0)', opacity: 0 }}
          animate={mode === 'read' ? { transform: 'scale(1)', opacity: 1 } : { transform: 'scale(0)', opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          {readLabel}
        </m.div>
      </m.div>

      <m.div className="ea-cursor-anchor" style={{ x, y, opacity: visible }}>
        <m.div
          className="ea-cursor-dot"
          style={{ width: dot, height: dot, left: -dot / 2, top: -dot / 2 }}
          animate={{ transform: mode === 'dot' ? 'scale(1)' : mode === 'link' ? 'scale(0.5)' : 'scale(0)' }}
          transition={{ duration: 0.3, ease: EASE }}
        />
      </m.div>
    </div>
  )
}

export default InkCursor