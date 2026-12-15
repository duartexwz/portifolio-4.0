// Hero.jsx
import { HERO_DATA } from '../../data/mayckonData';
import Mayckon from '@/components/ui/Mayckon-author-hero';
import About from '../../components/sections/About/About';
import Services from '../../components/sections/Services/Services';
import ProjetosDestaques from '@/components/sections/ProjetosDestaques/ProjetosDestaques';
import FAQ from '../../components/sections/FAQ/FAQ';
import {Technologies} from '@/components/sections/Technologies/Technologies';
import Footer from '../../components/sections/Footer/Footer';
import Feedback from '../../components/sections/Feedback/Feedback';
import FeedbackForm from '../../components/sections/Feedback/FeedbackForm';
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

      <Services />
      <Technologies />
      <ProjetosDestaques />
      <About />
      <FAQ />
      <Feedback limit={3} showAll={false} />
      <FeedbackForm />
      <Footer />
    </>
  );
};

export default Hero;
