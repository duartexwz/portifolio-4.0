// Hero.jsx
import { HERO_DATA } from '../../data/mayckonData';
import Mayckon from '@/components/ui/Mayckon-author-hero';
import {Tecnologias} from '../../components/sections/Tecnologias/Tecnologias';
import Projects from '../../components/sections/Projects/Projects';
import About from '../../components/sections/About/About';
import Services from '../../components/sections/Services/Services';
import FAQ from '../../components/sections/FAQ/FAQ';
import Footer from '../../components/sections/Footer/Footer';
import Feedback from '../../components/sections/Feedback/Feedback';
import './Hero.css'

export const Hero = () => {
  return (
    <>
      <Mayckon
        brand={HERO_DATA.brand}
        navLinks={HERO_DATA.navLinks}
        navCta={HERO_DATA.navCta}
        navStatus={HERO_DATA.navStatus}
        name={HERO_DATA.name}
        intro={HERO_DATA.intro}
        portrait={HERO_DATA.portrait}
        letter={HERO_DATA.letter}
        socialLinks={HERO_DATA.socialLinks}
      />

      <Tecnologias />
      <Projects />
      <About />
      <Services />
      <FAQ />
      <Feedback limit={3} showAll={false} />
      <Footer />
    </>
  );
};

export default Hero;
