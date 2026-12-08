import { useEffect, useRef } from 'react';
import { initSmoothScroll } from './animations/smoothScroll';
import { useScrollChoreography } from './animations/useScrollChoreography';
import { LaptopStage } from './three/LaptopStage';
import { Navbar } from './components/Navbar';
import { BerandaSection } from './sections/BerandaSection';
import { TentangSection } from './sections/TentangSection';
import { LayananSection } from './sections/LayananSection';
import { PembinaanSection } from './sections/PembinaanSection';
import { PencapaianSection } from './sections/PencapaianSection';
import { PengelolaSection } from './sections/PengelolaSection';
import { DaftarFooterSection } from './sections/DaftarFooterSection';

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
        <BerandaSection />
        <TentangSection />
        <LayananSection />
        <PembinaanSection />
        <PencapaianSection />
        <PengelolaSection />
      </main>
      <DaftarFooterSection />
    </div>
  );
}

export default App;
