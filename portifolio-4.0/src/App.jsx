import { domAnimation, LazyMotion } from 'motion/react'
import { DEFAULT_MOTION, DEFAULT_SPLASH, MayckonContext, EMPTY_LETTER } from './context/MayckonContext'
import { HERO_DATA } from './data/MayckonData'
import Hero from './pages/Hero/Hero'

export function App() {
  const value = {
    BRAND: HERO_DATA.brand,
    NAV_LINKS: HERO_DATA.navLinks,
    NAV_CTA: HERO_DATA.navCta,
    NAV_STATUS: HERO_DATA.navStatus,
    NAME: HERO_DATA.name,
    INTRO: HERO_DATA.intro,
    IMAGES: { portrait: HERO_DATA.portrait },
    BOOKS: HERO_DATA.books,
    BOOK_CARD: HERO_DATA.bookCard,
    LETTER: HERO_DATA.letter ?? EMPTY_LETTER,
    SOCIAL_LINKS: HERO_DATA.socialLinks,
    MOTION: DEFAULT_MOTION,
    SPLASH: DEFAULT_SPLASH,
    REDUCED: undefined
  }

  return (
    <MayckonContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <main data-slot='elias' className='bg-ea-page w-full'>
          <Hero />
        </main>
      </LazyMotion>
    </MayckonContext.Provider>
  )
}

export default App