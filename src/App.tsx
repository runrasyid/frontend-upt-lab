import { useEffect, useRef } from 'react';
import { initSmoothScroll } from './animations/smoothScroll';
import { useScrollChoreography } from './animations/useScrollChoreography';
import { LaptopStage } from './three/LaptopStage';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { PillarsSection } from './sections/PillarsSection';
import { HorizontalLabsSection } from './sections/HorizontalLabsSection';
import { ProcessSection } from './sections/ProcessSection';
import { MetricsSection } from './sections/MetricsSection';
import { TeamCardsSection } from './sections/TeamCardsSection';
import { FooterCtaSection } from './sections/FooterCtaSection';

export function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return initSmoothScroll();
  }, []);

  useScrollChoreography(containerRef);

  return (
    <div ref={containerRef} className="page-wrap">
      <LaptopStage />
      <Navbar />
      <main>
        <HeroSection />
        <PillarsSection />
        <HorizontalLabsSection />
        <ProcessSection />
        <MetricsSection />
        <TeamCardsSection />
      </main>
      <FooterCtaSection />
    </div>
  );
}

export default App;
