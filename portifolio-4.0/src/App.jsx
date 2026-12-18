import { useEffect } from 'react';
import { domAnimation, LazyMotion } from "motion/react";
import {
  DEFAULT_MOTION,
  DEFAULT_SPLASH,
  MayckonContext,
  EMPTY_LETTER,
} from "./context/MayckonContext";
import { HERO_DATA } from "./data/mayckonData";
import projetosData from "./data/projetos.json";
import tecnologiasData from "./data/tecnologias.json";
import faqData from "./data/faq.json";
import Hero from "./pages/Hero/Hero";
import About from "./components/sections/About/About";
import Services from "./components/sections/Services/Services";
import Projects from "./components/sections/Projects/Projects";
import PrivacyPolicy from "./components/sections/PrivacyPolicy/PrivacyPolicy";
import TermsOfUse from "./components/sections/TermsOfUse/TermsOfUse";
import ProjectDetail from "./pages/ProjectDetail/ProjectDetail";
import Feedbacks from "./pages/Feedbacks/Feedbacks";
import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/sections/Footer/Footer";
import InkButton from "./components/ui/InkButton/InkButton";
import LegalConsentModal from "./components/ui/LegalConsentModal/LegalConsentModal";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

const PageLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
);

const NotFound = () => (
  <PageLayout>
    <section className="min-h-[70vh] bg-ea-page text-ea-ink p-8 flex flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-ea-display font-bold mb-3">Página não encontrada</h1>
      <p className="text-ea-muted mb-6">O endereço solicitado não existe ou foi movido.</p>
      <InkButton label="Voltar ao início" to="/" icon="up-right" />
    </section>
  </PageLayout>
);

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
    FAQ: faqData ?? HERO_DATA.faq,
    IMAGES: { portrait: HERO_DATA.portrait },
    BOOKS: HERO_DATA.books,
    BOOK_CARD: HERO_DATA.bookCard,
    PROJECTS: {
      eyebrow: HERO_DATA.projects?.eyebrow ?? 'Projetos',
      title: HERO_DATA.projects?.title ?? 'Projetos',
      description: HERO_DATA.projects?.description ?? '',
      cta: HERO_DATA.projects?.cta ?? { label: 'Ver todos os projetos', href: '/projetos' },
      items: Array.isArray(projetosData) ? projetosData : (HERO_DATA.projects?.items ?? []),
    },
    TECNOLOGIAS: tecnologiasData ?? HERO_DATA.tecnologias,
    LETTER: HERO_DATA.letter ?? EMPTY_LETTER,
    SOCIAL_LINKS: HERO_DATA.socialLinks,
    MOTION: DEFAULT_MOTION,
    SPLASH: DEFAULT_SPLASH,
    REDUCED: undefined,
  };

  return (
    <MayckonContext.Provider value={value}>
      <LazyMotion features={domAnimation}>
        <Router>
          <LegalConsentModal />
          <ScrollToTop />
          <Routes>
            <Route path='/' element={<Hero />} />
            <Route path='/projeto/:slug' element={<ProjectDetail />} />
            <Route path='/sobre' element={<PageLayout><About /></PageLayout>} />
            <Route path='/servicos' element={<PageLayout><Services /></PageLayout>} />
            <Route path='/projetos' element={<Projects />} />
            <Route path='/politica-de-privacidade' element={<PageLayout><PrivacyPolicy /></PageLayout>} />
            <Route path='/termos-de-uso' element={<PageLayout><TermsOfUse /></PageLayout>} />
            <Route path='/feedbacks' element={<Feedbacks />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Router>
      </LazyMotion>
    </MayckonContext.Provider>
  );
}

export default App;

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      let attempts = 0;
      let timerId = null;
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        if (attempts < 20) {
          attempts += 1;
          timerId = window.setTimeout(scrollToHash, 50);
        }
      };
      scrollToHash();
      return () => {
        if (timerId !== null) window.clearTimeout(timerId);
      };
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, key]);
  return null;
};
