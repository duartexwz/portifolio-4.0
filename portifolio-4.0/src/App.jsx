import { domAnimation, LazyMotion } from 'motion/react'
import { DEFAULT_MOTION, DEFAULT_SPLASH, MayckonContext, EMPTY_LETTER } from './context/MayckonContext'
import { HERO_DATA } from './data/MayckonData'
import Hero from './pages/Hero/Hero'
import Services from './components/sections/Services/Services'
import About from './components/sections/About/About'
import Projects from './components/sections/Projects/Projects'
import Testimonials from './components/sections/Testimonials/Testimonials'
import FAQ from './components/sections/FAQ/FAQ'
import Contact from './components/sections/Contact/Contact'
import Footer from './components/sections/Footer/Footer'

export function App() {
  const value = {
    ...HERO_DATA,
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
    SERVICES: HERO_DATA.services,
    ABOUT: HERO_DATA.about,
    PROJECTS: HERO_DATA.projects,
    TESTIMONIALS: HERO_DATA.testimonials,
    FAQ: HERO_DATA.faq,
    CONTACT: HERO_DATA.contact,
    FOOTER: HERO_DATA.footer,
    MOTION: DEFAULT_MOTION,
    SPLASH: DEFAULT_SPLASH,
    REDUCED: undefined,
  }

  return (
    <MayckonContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <main data-slot='elias' className='bg-ea-page w-full'>
          <Hero />
          <Services />
          <About />
          <Projects />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer />
        </main>
      </LazyMotion>
    </MayckonContext.Provider>
  )
}

export default App
