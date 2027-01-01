import { ScrollToTop } from 'kalki-ui';
import { TopBar } from '@/components/layout/TopBar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/hero/HeroSection';
import { LiveStudio } from '@/components/playground/LiveStudio';
import { ExamplesGallery } from '@/components/examples/ExamplesGallery';
import { GuidesSection } from '@/components/Docs/GuidesSection';
import { ApiReference } from '@/components/Docs/ApiReference';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#playground"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--brand)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to playground
      </a>
      <TopBar />
      <main className="min-w-0">
        <HeroSection />
        <LiveStudio />
        <ExamplesGallery />
        <GuidesSection />
        <ApiReference />
      </main>
      <Footer />
      <ScrollToTop threshold={360} variant="outline" size="md" aria-label="Scroll to top" />
    </div>
  );
}

export default App;
