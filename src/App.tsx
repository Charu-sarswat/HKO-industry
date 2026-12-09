import { SvgSymbols } from '@/components/common/SvgSymbols';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { TopBar } from '@/components/layout/TopBar';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { AboutSection } from '@/components/sections/AboutSection';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { ClientsStrip } from '@/components/sections/ClientsStrip';
import { ContactSection } from '@/components/sections/ContactSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { InfrastructureSection } from '@/components/sections/InfrastructureSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { QualitySection } from '@/components/sections/QualitySection';
import { StatsBand } from '@/components/sections/StatsBand';
import { TeamSection } from '@/components/sections/TeamSection';
import { useReveal } from '@/hooks/useReveal';
import { useTilt } from '@/hooks/useTilt';

export function App() {
  useReveal();
  useTilt();

  return (
    <>
      <SvgSymbols />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy-dd focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-bold"
      >
        Skip to main content
      </a>
      <TopBar />
      <Header />
      <main id="main-content">
        <HeroSection />
        <ClientsStrip />
        <AboutSection />
        <StatsBand />
        <ProductsSection />
        <CapabilitiesSection />
        <ProcessSection />
        <QualitySection />
        <InfrastructureSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
