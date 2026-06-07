import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowToEnjoy } from './components/HowToEnjoy';
import { ProductContents } from './components/ProductContents';
import { Benefits } from './components/Benefits';
import { BeautySection } from './components/BeautySection';
import { TrustBadges } from './components/TrustBadges';
import { CTAFooter } from './components/CTAFooter';

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Hero />
        <HowToEnjoy />
        <ProductContents />
        <Benefits />
        <BeautySection />
        <TrustBadges />
      </main>
      <CTAFooter />
    </LanguageProvider>
  );
}

export default App;
