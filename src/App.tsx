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
import { OrganisasiUptPage } from './pages/OrganisasiUptPage';
import { DashboardPage } from './pages/DashboardPage';
import { usePathname } from './router';

function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);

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

export function App() {
  const pathname = usePathname();

  useEffect(() => {
    return initSmoothScroll();
  }, []);

  if (pathname === '/dashboard') {
    return <DashboardPage />;
  }

  if (pathname === '/organisasiupt') {
    return <OrganisasiUptPage />;
  }

  return <LandingPage />;
}

export default App;
