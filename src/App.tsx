import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { CommunitySection } from './components/CommunitySection';
import { ContactSection } from './components/ContactSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { FreePassSection } from './components/FreePassSection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111]">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#E52B32] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Saltar al contenido principal
        </a>

        <Navbar />

        <main id="contenido-principal">
          <HeroSection />
          <AboutSection />
          <DisciplinesSection />
          <FreePassSection />
          <CommunitySection />
          <LocationSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingActions />
      </div>
    </MotionConfig>
  );
}
