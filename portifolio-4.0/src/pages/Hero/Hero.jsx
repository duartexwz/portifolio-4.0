// Hero.jsx
import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, m, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import { EASE, DEFAULT_MOTION, IntroContext, MEDIA, OnScreenContext, reveal, useMayckon, useReduce } from '../../context/MayckonContext'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import Navbar from '../../components/layout/Navbar/Navbar'
import AuthorIntro from '../../components/sections/AuthorIntro/AuthorIntro'
import TomorrowLetter from '../../components/sections/TomorrowLetter/TomorrowLetter'
import FeaturedBook from '../../components/sections/FeaturedBook/FeaturedBook'
import Tecnologias from '../../components/sections/Tecnologias/Tecnologias'
import InkFilters from '../../components/ui/InkFilters/InkFilters'
import InkCursor from '../../components/ui/InkCursor/InkCursor'
import InkSplash from '../../components/ui/InkSplash/InkSplash'
import MaskedWord from '../../components/ui/MaskedWord/MaskedWord'
import SocialLinks from '../../components/ui/SocialLinks/SocialLinks'
import './Hero.css'

const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }

export const Hero = () => {
  const { BOOKS, IMAGES, LETTER: letter, MOTION: motionContextMOTION, name, REDUCED } = useMayckon()
  const MOTION = motionContextMOTION || DEFAULT_MOTION
  const [opened, setOpened] = useState(false)
  const [spotReady, setSpotReady] = useState(false)
  const [onScreen, setOnScreen] = useState(true)

  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const spotOpenRef = useRef(false)

  const reduceMotion = useReduce()
  const finePointer = useMediaQuery(MEDIA.finePointer)
  const composition = useMediaQuery(MEDIA.composition)
  const mediaReduced = useMediaQuery(MEDIA.reducedMotion)
  const prefersReduced = REDUCED ?? mediaReduced

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const depthX = useSpring(pointerX, DEPTH_SPRING)
  const depthY = useSpring(pointerY, DEPTH_SPRING)

  const firstX = useTransform(depthX, (value) => value * -MOTION.depth.first)
  const firstY = useTransform(depthY, (value) => value * -MOTION.depth.first * 0.4)
  const lastX = useTransform(depthX, (value) => value * -MOTION.depth.last)
  const lastY = useTransform(depthY, (value) => value * -MOTION.depth.last * 0.3)
  const portraitX = useTransform(depthX, (value) => value * MOTION.depth.portrait)

  const spotX = useMotionValue(0)
  const spotY = useMotionValue(0)
  const spotRadius = useMotionValue(0)
  const spotCentreX = useSpring(spotX, SPOT_SPRING)
  const spotCentreY = useSpring(spotY, SPOT_SPRING)
  const spotXVar = useMotionTemplate`${spotCentreX}px`
  const spotYVar = useMotionTemplate`${spotCentreY}px`
  const spotRadiusVar = useMotionTemplate`${spotRadius}px`

  const { delays, spotlight } = MOTION
  const depthActive = finePointer && !reduceMotion
  const spotActive = depthActive && composition && spotReady
  const started = opened || prefersReduced
  const cursorActive = finePointer && !prefersReduced

  const spotStyle = { '--ea-spot-x': spotXVar, '--ea-spot-y': spotYVar, '--ea-spot-r': spotRadiusVar }

  useEffect(() => {
    if (!started) return
    const timer = window.setTimeout(() => setSpotReady(true), spotlight.readyAfter * 1000)
    return () => window.clearTimeout(timer)
  }, [started, spotlight.readyAfter])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let visible = true
    const update = () => setOnScreen(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })

    observer.observe(section)
    document.addEventListener('visibilitychange', update)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const handleSplashOpen = useCallback(() => setOpened(true), [])

  const handlePointerMove = (event) => {
    if (!depthActive) return
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
    pointerY.set((event.clientY / window.innerHeight) * 2 - 1)

    if (!spotActive || !canvasRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    if (!spotOpenRef.current) {
      spotOpenRef.current = true
      if (spotRadius.get() < 1) {
        spotCentreX.jump(x)
        spotCentreY.jump(y)
      }
      animate(spotRadius, spotlight.radius, { duration: 0.6, ease: EASE })
    }

    spotX.set(x)
    spotY.set(y)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
    spotOpenRef.current = false
    animate(spotRadius, 0, { duration: 0.45, ease: EASE })
  }

  return (
    <>
      <section
        ref={sectionRef}
        id='top'
        aria-label={`${name.first} ${name.last}`}
        className={`ea-hero bg-ea-page text-ea-ink font-ea-sans relative ${cursorActive ? 'ea-has-cursor' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <InkFilters />
        {cursorActive && <InkCursor />}
        {!prefersReduced && <InkSplash onOpen={handleSplashOpen} />}

        <IntroContext.Provider value={started}>
          <Navbar />

          <div className='ea-wrap ea-stage'>
            <m.div ref={canvasRef} className='ea-canvas' style={spotStyle}>
              <div className='ea-figure'>
                <div className='ea-layer ea-layer-name ea-layer-base'>
                  <h1 className='ea-name font-ea-display font-black uppercase'>
                    <span className='sr-only'>{`${name.first} ${name.last}`}</span>
                    <m.span className='ea-name-first text-ea-accent' style={{ x: firstX, y: firstY }}>
                      <MaskedWord text={name.first} delay={delays.first} from='below' />
                    </m.span>
                    <m.span className='ea-name-last text-ea-ink' style={{ x: lastX, y: lastY }}>
                      <MaskedWord text={name.last} delay={delays.last} from='above' reverse />
                    </m.span>
                  </h1>
                </div>

                {spotActive && (
                  <div aria-hidden className='ea-layer ea-layer-name ea-layer-ink'>
                    <div className='ea-name font-ea-display font-black uppercase'>
                      <m.span className='ea-name-first ea-ink-first' style={{ x: firstX, y: firstY }}>
                        {name.first}
                      </m.span>
                      <m.span className='ea-name-last ea-ink-last' style={{ x: lastX, y: lastY }}>
                        {name.last}
                      </m.span>
                    </div>
                  </div>
                )}

                <div className='ea-layer ea-layer-portrait ea-layer-base'>
                  {IMAGES?.portrait && (
                    <m.img
                      src={IMAGES?.portrait?.src}
                      alt={IMAGES?.portrait?.alt}
                      width={IMAGES?.portrait?.width}
                      height={IMAGES?.portrait?.height}
                      fetchPriority='high'
                      decoding='async'
                      className='ea-portrait origin-bottom'
                      style={{ x: portraitX }}
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
                      animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
                      transition={reveal(reduceMotion, delays.portrait, 1.3)}
                    />
                  )}
                </div>

                {spotActive && IMAGES?.portrait && (
                  <div aria-hidden className='ea-layer ea-layer-portrait ea-layer-ink'>
                    <m.img
                      src={IMAGES?.portrait?.src}
                      alt=''
                      width={IMAGES?.portrait?.width}
                      height={IMAGES?.portrait?.height}
                      decoding='async'
                      className='ea-portrait ea-ink-portrait'
                      style={{ x: portraitX }}
                    />
                  </div>
                )}
              </div>

              <AuthorIntro />

              <OnScreenContext.Provider value={onScreen}>
                {letter?.messages?.length > 0 && <TomorrowLetter />}
                {BOOKS?.length > 0 && <FeaturedBook />}
              </OnScreenContext.Provider>

              <SocialLinks />
            </m.div>
          </div>
        </IntroContext.Provider>
      </section>

      <Tecnologias />
    </>
  )
}

export default Hero
