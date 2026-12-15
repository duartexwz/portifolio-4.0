import { domAnimation, LazyMotion } from "motion/react";
import {
  DEFAULT_MOTION,
  DEFAULT_SPLASH,
  MayckonContext,
  EMPTY_LETTER,
} from "./context/MayckonContext";
import { HERO_DATA } from "./data/mayckonData";
import Hero from "./pages/Hero/Hero";
import About from "./components/sections/About/About";
import Services from "./components/sections/Services/Services";
import Projects from "./components/sections/Projects/Projects";
import PrivacyPolicy from "./components/sections/PrivacyPolicy/PrivacyPolicy";
import TermsOfUse from "./components/sections/TermsOfUse/TermsOfUse";
import ProjectDetail from "./pages/ProjectDetail/ProjectDetail";
import Feedbacks from "./pages/Feedbacks/Feedbacks";
import LegalConsentModal from "./components/ui/LegalConsentModal/LegalConsentModal";
import { Analytics } from "@vercel/analytics/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export function App() {
  const value = {
    BRAND: HERO_DATA.brand,
    NAV_LINKS: HERO_DATA.navLinks,
    NAV_CTA: HERO_DATA.navCta,
    NAV_STATUS: HERO_DATA.navStatus,
    NAME: HERO_DATA.name,
    INTRO: HERO_DATA.intro,
    ABOUT: HERO_DATA.about,
    SERVICES: HERO_DATA.services,
    CONTACT: HERO_DATA.contact,
    FOOTER: HERO_DATA.footer,
    TESTIMONIALS: HERO_DATA.testimonials,
    FAQ: HERO_DATA.faq,
    IMAGES: { portrait: HERO_DATA.portrait },
    BOOKS: HERO_DATA.books,
    BOOK_CARD: HERO_DATA.bookCard,
    PROJECTS: HERO_DATA.projects,
    LETTER: HERO_DATA.letter ?? EMPTY_LETTER,
    SOCIAL_LINKS: HERO_DATA.socialLinks,
    MOTION: DEFAULT_MOTION,
    SPLASH: DEFAULT_SPLASH,
    REDUCED: undefined,
  };

  return (
    <MayckonContext.Provider value={value}>
      <Analytics />
      <LazyMotion features={domAnimation}>
        <LegalConsentModal />
        <Router>
          <Routes>
            <Route path='/' element={<Hero />} />
            <Route path='/projeto/:slug' element={<ProjectDetail />} />
            <Route path='/sobre' element={<About />} />
            <Route path='/servicos' element={<Services />} />
            <Route path='/projetos' element={<Projects />} />
            <Route path='/politica-de-privacidade' element={<PrivacyPolicy />} />
            <Route path='/termos-de-uso' element={<TermsOfUse />} />
            <Route path='/feedbacks' element={<Feedbacks />} />
          </Routes>
        </Router>
      </LazyMotion>
    </MayckonContext.Provider>
  );
}

export default App;
