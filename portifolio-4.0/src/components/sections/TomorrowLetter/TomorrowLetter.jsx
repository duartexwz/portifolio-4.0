// TomorrowLetter.jsx
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { EASE, reveal, useMayckon, useHeroOnScreen, useIntroStarted, useReduce } from '../../../context/MayckonContext'
import './TomorrowLetter.css'

const tomorrowLabel = () => {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  return date.toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' })
}

const pad = (value) => String(value).padStart(2, '0')

const Envelope = ({ date }) => {
  const { LETTER } = useMayckon()
  const reduceMotion = useReduce()
  const timing = (delay, duration) => (reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE })

  return (
    <span aria-hidden className='ea-envelope'>
      <m.span className='ea-envelope-letter' initial={{ transform: 'translateY(-78%)' }} animate={{ transform: 'translateY(6%)' }} transition={timing(0.2, 1.05)} />
      <span className='ea-envelope-side ea-envelope-left' />
      <span className='ea-envelope-side ea-envelope-right' />
      <span className='ea-envelope-bottom' />
      <m.span className='ea-envelope-flap' initial={{ transform: 'rotateX(180deg)', opacity: 0 }} animate={{ transform: 'rotateX(0deg)', opacity: 1 }} transition={timing(1.2, 0.95)}>
        <span className='ea-envelope-flap-shape' />
      </m.span>
      <m.span className='ea-wax-seal font-ea-display' initial={{ transform: 'scale(2.2)', opacity: 0 }} animate={{ transform: 'scale(1)', opacity: 1 }} transition={timing(2.25, 0.55)}>
        {LETTER.seal}
      </m.span>
      <m.span className='ea-postmark' initial={{ transform: 'scale(1.7) rotate(-34deg)', opacity: 0 }} animate={{ transform: 'scale(1) rotate(-12deg)', opacity: 1 }} transition={timing(2.75, 0.55)}>
        <span>{LETTER.postmark}</span>
        <span className='ea-postmark-date'>{date}</span>
      </m.span>
    </span>
  )
}

export const TomorrowLetter = () => {
  const { LETTER, MOTION } = useMayckon()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const [stage, setStage] = useState('typing')
  const waitedRef = useRef({ step: '', ms: 0 })

  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const onScreen = useHeroOnScreen()

  const timing = MOTION.letter
  const message = LETTER.messages[index]
  const shown = reduceMotion ? message : message.slice(0, typed)
  const finished = shown.length === message.length
  const swap = reduceMotion ? { duration: 0 } : { duration: 0.75, ease: EASE }

  useEffect(() => {
    if (!started || reduceMotion || !onScreen) return

    let delay
    let step

    if (stage === 'typing' && typed < message.length) {
      const previous = message[typed - 1] ?? ''
      delay = timing.perCharacter + (/[,.]/.test(previous) ? timing.pauseAfterPunctuation : 0)
      step = () => setTyped((count) => count + 1)
    } else if (stage === 'typing') {
      delay = timing.beforeSeal
      step = () => setStage('pressing')
    } else if (stage === 'pressing') {
      delay = timing.press
      step = () => setStage('sealing')
    } else {
      delay = timing.sealHold
      step = () => {
        setIndex((current) => (current + 1) % LETTER.messages.length)
        setTyped(0)
        setStage('typing')
      }
    }

    const key = `${index}:${stage}:${typed}`
    const waited = waitedRef.current.step === key ? waitedRef.current.ms : 0
    const begun = performance.now() - waited
    const timer = window.setTimeout(step, Math.max(0, delay * 1000 - waited))

    return () => {
      waitedRef.current = { step: key, ms: performance.now() - begun }
      window.clearTimeout(timer)
    }
  }, [started, reduceMotion, onScreen, index, stage, typed, message, timing])

  return (
    <m.section
      aria-label={LETTER.eyebrow}
      className='ea-pad'
      initial={{ clipPath: 'inset(0% 0% 0% 100%)' }}
      animate={started ? { clipPath: 'inset(-10% -10% 0% -10%)' } : undefined}
      transition={reveal(reduceMotion, MOTION.delays.pad, 1.15)}
    >
      <p className='sr-only'>{`${LETTER.greeting} ${LETTER.messages[0]}`}</p>

      <div aria-hidden className='ea-pad-inner'>
        <AnimatePresence mode='wait' initial={false}>
          {stage !== 'sealing' ? (
            <m.div
              key={`sheet-${index}`}
              className='ea-letter-sheet'
              initial={{ opacity: 0, transform: 'translateY(28px) rotate(-1.4deg)' }}
              animate={{ opacity: 1, transform: 'translateY(0px) rotate(-1.4deg)' }}
              exit={{ opacity: 0, transform: 'translateY(40px) scale(0.94) rotate(-1.4deg)' }}
              transition={swap}
            >
              <p className='ea-letter-eyebrow'>{LETTER.eyebrow}</p>
              <span className={`ea-letter-stamp ${finished ? 'is-ready' : ''} ${stage === 'pressing' ? 'is-pressed' : ''}`}>
                {LETTER.stamp}
              </span>
              <p className='ea-letter-greeting'>{LETTER.greeting}</p>
              <p className='ea-letter-field ea-letter-read'>
                {shown}
                {stage === 'typing' && !reduceMotion && <span className='ea-letter-caret' />}
              </p>
              <p className='ea-letter-meta'>
                {LETTER.counter} {pad(index + 1)} / {pad(LETTER.messages.length)}
              </p>
            </m.div>
          ) : (
            <m.div
              key={`envelope-${index}`}
              className='ea-letter-envelope-view'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: '70%', rotate: 8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.6, 0, 0.35, 1] }}
            >
              <p className='ea-letter-eyebrow'>
                {LETTER.sealing} · {tomorrowLabel()}
              </p>
              <Envelope date={tomorrowLabel()} />
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.section>
  )
}

export default TomorrowLetter