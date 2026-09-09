import { render } from 'preact';
import { useState } from 'preact/hooks';
import './style.css';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { TasteExplorer } from './components/TasteExplorer';
import { HowItWorks } from './components/HowItWorks';
import { AiAssistantSection } from './components/AiAssistantSection';
import { GroupDiningSection } from './components/GroupDiningSection';
import { PartnerNetwork } from './components/PartnerNetwork';
import { PromoBanner } from './components/PromoBanner';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { AppDownloadSection } from './components/AppDownloadSection';
import { Footer } from './components/Footer';
import { MealDetailModal } from './components/MealDetailModal';
import { DownloadModal } from './components/DownloadModal';
import { ScrollReveal, ScrollProgress, BackToTopButton } from './components/MotionEffects';
import { LOCALES, CountryCode, LocalizedMeal } from './data/locales';

export function App() {
  const [countryCode, setCountryCode] = useState<CountryCode>('NG');
  const [selectedMeal, setSelectedMeal] = useState<LocalizedMeal | null>(null);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const currentLocale = LOCALES[countryCode] || LOCALES.NG;

  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openDownload = () => {
    setDownloadModalOpen(true);
  };

  return (
    <div class="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/30 selection:text-white font-sans antialiased">
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-primary focus:text-white focus:font-bold focus:rounded-xl focus:shadow-glow focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Reading Progress Bar (Framer Motion Scroll Tracker) */}
      <ScrollProgress />

      {/* Fixed Pill Navigation with Country Switcher */}
      <Navbar
        locale={currentLocale}
        onSelectCountry={(code) => setCountryCode(code)}
        onDownloadClick={openDownload}
      />

      {/* Main Content Landmark */}
      <main id="main-content" role="main" tabIndex={-1} class="flex-1 outline-none">
        {/* Hero Section */}
        <Hero
          locale={currentLocale}
          onExploreClick={scrollToExplore}
          onDownloadClick={openDownload}
        />

        {/* Social Proof & Localized Ticker */}
        <ScrollReveal direction="up" delay={0.1}>
          <StatsBar locale={currentLocale} />
        </ScrollReveal>

        {/* Live Interactive Taste Catalog */}
        <ScrollReveal direction="up">
          <TasteExplorer
            locale={currentLocale}
            onMealSelect={(meal) => setSelectedMeal(meal)}
          />
        </ScrollReveal>

        {/* 3-Step "How It Works" */}
        <ScrollReveal direction="up">
          <HowItWorks locale={currentLocale} />
        </ScrollReveal>

        {/* Tastiq AI & Voice Craving Simulator */}
        <ScrollReveal direction="up">
          <AiAssistantSection locale={currentLocale} />
        </ScrollReveal>

        {/* Signature Group Dining Compatibility Feature */}
        <ScrollReveal direction="up">
          <GroupDiningSection locale={currentLocale} />
        </ScrollReveal>

        {/* Partner Ecosystem (Restaurants & Couriers) */}
        <ScrollReveal direction="up">
          <PartnerNetwork locale={currentLocale} />
        </ScrollReveal>

        {/* Welcome Voucher Banner */}
        <ScrollReveal direction="up" scale>
          <PromoBanner locale={currentLocale} />
        </ScrollReveal>

        {/* Foodie Testimonials */}
        <ScrollReveal direction="up">
          <Testimonials />
        </ScrollReveal>

        {/* Frequently Asked Questions */}
        <ScrollReveal direction="up">
          <FaqSection locale={currentLocale} />
        </ScrollReveal>

        {/* Mobile App Download Section */}
        <ScrollReveal direction="up">
          <AppDownloadSection locale={currentLocale} />
        </ScrollReveal>
      </main>

      {/* Comprehensive Directory Footer */}
      <Footer locale={currentLocale} />

      {/* Floating Back to Top Button */}
      <BackToTopButton />

      {/* Interactive Dish Order / Reservation Modal */}
      <MealDetailModal
        meal={selectedMeal}
        onClose={() => setSelectedMeal(null)}
        onDownloadApp={() => {
          setSelectedMeal(null);
          setDownloadModalOpen(true);
        }}
      />

      {/* App Store Download / QR Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}

render(<App />, document.getElementById('app')!);
