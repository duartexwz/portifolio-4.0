// FeaturedBook.jsx
import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowUpRightIcon } from 'lucide-react'
import { MEDIA, reveal, useMayckon, useHeroOnScreen, useIntroStarted, useReduce } from '../../../context/MayckonContext'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { AuthorCoverDays, AuthorCoverLamp, AuthorCoverPath, AuthorCoverSunrise } from '../../ui/BookCovers/BookCovers'
import './FeaturedBook.css'

const COVER_ART = { sunrise: AuthorCoverSunrise, lamp: AuthorCoverLamp, path: AuthorCoverPath, days: AuthorCoverDays }
const TURN_SPRING = { stiffness: 160, damping: 20, mass: 0.7 }
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 }
const REST = { rotateY: -24, rotateX: 6 }

export const FeaturedBook = () => {
  const { BOOK_CARD, BOOKS, MOTION, name: nameFromContext } = useMayckon()
  const name = nameFromContext || { first: 'Mayckon', last: 'Duarte' }
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [cycled, setCycled] = useState(false)
  const [hovered, setHovered] = useState(false)

  const swapRef = useRef(null)
  const shownRef = useRef(null)

  const reduceMotion = useReduce()
  const started = useIntroStarted()
  const onScreen = useHeroOnScreen()
  const finePointer = useMediaQuery(MEDIA.finePointer)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const peek = useMotionValue(0)
  const openness = useMotionValue(0)

  const springX = useSpring(pointerX, TURN_SPRING)
  const springY = useSpring(pointerY, TURN_SPRING)
  const springPeek = useSpring(peek, TURN_SPRING)
  const springOpen = useSpring(openness, OPEN_SPRING)

  const rotateY = useTransform([springX, springOpen], ([x, o]) => (REST.rotateY + x * MOTION.bookTilt) * (1 - o) + x * 3 * o)
  const rotateX = useTransform([springY, springOpen], ([y, o]) => (REST.rotateX - y * MOTION.bookTilt * 0.5) * (1 - o) - y * 2 * o)
  const shiftX = useTransform(springOpen, (value) => `${value * 50}%`)
  const scale = useTransform(springOpen, (value) => 1 + value * 0.2)
  const shadowScale = useTransform(springOpen, (value) => 1 + value * 1.1)
  const coverRotate = useTransform([springPeek, springOpen], ([p, o]) => -Math.max(p * MOTION.bookOpen, o * 178))

  const turnActive = finePointer && !reduceMotion
  const { delays } = MOTION
  const book = BOOKS[index]
  const CoverArt = COVER_ART[book.art] || AuthorCoverSunrise

  const coverStyle = {
    rotateY, rotateX, x: shiftX, scale,
    '--ea-cover': book.colors.cover,
    '--ea-cover-type': book.colors.type,
    '--ea-spine': book.colors.spine
  }

  const closeBook = useCallback(() => {
    setOpen(false)
    openness.set(0)
  }, [openness])

  useEffect(() => {
    if (!open) return
    const handleKey = (event) => {
      if (event.key === 'Escape') closeBook()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, closeBook])

  useEffect(() => {
    return () => {
      if (swapRef.current) window.clearTimeout(swapRef.current)
    }
  }, [])

  const handleClick = () => {
    peek.set(0)
    if (!open) {
      setOpen(true)
      if (reduceMotion) springOpen.jump(1)
      openness.set(1)
      return
    }
    closeBook()
    if (reduceMotion) springOpen.jump(0)
    swapRef.current = window.setTimeout(
      () => {
        setCycled(true)
        setIndex((current) => (current + 1) % BOOKS.length)
      },
      reduceMotion ? 0 : 650
    )
  }

  useEffect(() => {
    if (!started || hovered || open || reduceMotion || !onScreen) return
    const shown = shownRef.current?.index === index ? shownRef.current.ms : 0
    const begun = performance.now() - shown

    const timer = window.setTimeout(
      () => {
        setCycled(true)
        setIndex((current) => (current + 1) % BOOKS.length)
      },
      Math.max(0, MOTION.bookCycle * 1000 - shown)
    )

    return () => {
      shownRef.current = { index, ms: performance.now() - begun }
      window.clearTimeout(timer)
    }
  }, [started, hovered, open, reduceMotion, onScreen, index, BOOKS.length, MOTION.bookCycle])

  useEffect(() => { shownRef.current = null }, [hovered, open])

  const handlePointerEnter = () => {
    setHovered(true)
    if (turnActive && !open) peek.set(1)
  }

  const handlePointerMove = (event) => {
    if (!turnActive) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  const handlePointerLeave = () => {
    setHovered(false)
    pointerX.set(0)
    pointerY.set(0)
    peek.set(0)
  }

  return (
    <figure className='ea-book'>
      <m.button
        type='button'
        aria-expanded={open}
        aria-label={`${open ? BOOK_CARD.close : BOOK_CARD.open} ${book.title}`}
        className='ea-book-frame block w-full overflow-hidden'
        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={started ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={reveal(reduceMotion, delays.book, 1.05)}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <span aria-hidden className='ea-book-stage'>
          <m.span className='ea-book-shadow' style={{ scaleX: shadowScale }} />

          <AnimatePresence initial={false}>
            <m.span
              key={index}
              className='ea-book-slot'
              initial={{ transform: 'translateX(100%)' }}
              animate={{ transform: 'translateX(0%)' }}
              exit={{ transform: 'translateX(-100%)' }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <m.span
                className='ea-book-3d'
                style={coverStyle}
                initial={cycled ? false : { y: '18%', opacity: 0 }}
                animate={started ? { y: '0%', opacity: 1 } : undefined}
                transition={reveal(reduceMotion, delays.book + 0.35, 1.1)}
              >
                <span className='ea-book-back' />
                <span className='ea-book-edge' />
                <span className='ea-book-spine'><span>{book.title}</span></span>
                <span className='ea-book-page'>
                  <span className='ea-book-page-text'>{book.text}</span>
                  <span className='ea-book-folio'>{BOOK_CARD.folio}</span>
                </span>
                <span className='ea-book-hinge'>
                  <m.span className='ea-book-cover' style={{ rotateY: coverRotate }}>
                    <span className='ea-book-cover-front'>
                      <CoverArt className='ea-book-art' />
                      <span className='ea-book-title font-ea-display'>
                        {book.coverLines.map((line) => (
                          <span key={line} className='block'>{line}</span>
                        ))}
                      </span>
                      <span className='ea-book-byline'>
                        <span>{`${name.first} ${name.last}`.trim()}</span>
                      </span>
                    </span>
                    <span className='ea-book-cover-inside'>
                      <span className='ea-book-page-chapter'>{book.chapter}</span>
                      <span className='ea-book-inside-title font-ea-display'>{book.chapterTitle}</span>
                    </span>
                  </m.span>
                </span>
              </m.span>
            </m.span>
          </AnimatePresence>
        </span>
      </m.button>

      <p className='sr-only' aria-live='polite'>
        {open ? `${book.title}. ${book.chapter}: ${book.chapterTitle}. ${book.text}` : ''}
      </p>

      <figcaption className='ea-book-caption flex items-center gap-3'>
        <m.span
          className='ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap'
          initial={{ opacity: 0, transform: 'translateX(-12px)' }}
          animate={started ? { opacity: 1, transform: 'translateX(0px)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.45, 0.8)}
        >
          <m.span key={index} className='block' initial={{ opacity: 0, transform: 'translateY(6px)' }} animate={{ opacity: 1, transform: 'translateY(0px)' }}>
            {book.label}
          </m.span>
        </m.span>
        <m.span
          className='ea-book-topics text-ea-muted text-[13px] whitespace-nowrap'
          initial={{ opacity: 0 }}
          animate={started ? { opacity: 1 } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.6, 0.8)}
        >
          <m.span key={index} className='block' initial={{ opacity: 0, transform: 'translateY(6px)' }} animate={{ opacity: 1, transform: 'translateY(0px)' }}>
            {book.topics.map((topic, position) => (
              <Fragment key={topic}>
                {position > 0 && <span aria-hidden className='text-ea-accent'>{' / '}</span>}
                {topic}
              </Fragment>
            ))}
          </m.span>
        </m.span>
        <m.a
          href={BOOK_CARD.href}
          aria-label={`Read about ${book.title}`}
          className='ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2'
          initial={{ transform: 'scale(0) rotate(-90deg)' }}
          animate={started ? { transform: 'scale(1) rotate(0deg)' } : undefined}
          transition={reveal(reduceMotion, delays.book + 0.7, 0.7)}
        >
          <span className='ea-cta-mark ea-cta-diagonal'>
            <ArrowUpRightIcon aria-hidden className='ea-cta-arrow ea-cta-arrow-out' strokeWidth={2} />
            <ArrowUpRightIcon aria-hidden className='ea-cta-arrow ea-cta-arrow-in' strokeWidth={2} />
          </span>
        </m.a>
      </figcaption>
    </figure>
  )
}

export default FeaturedBook