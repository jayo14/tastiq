import { useState, useEffect } from 'preact/hooks';
import { Menu, X, Smartphone, ChevronDown, Globe } from 'lucide-preact';
import { TastiqLogo } from './Logo';
import { LOCALES, CountryCode, LocaleData } from '../data/locales';

interface CountryOption {
  code: CountryCode;
  name: string;
  flag: string;
}

export function Navbar({
  locale = LOCALES.NG,
  onSelectCountry = () => {},
  onDownloadClick = () => {},
}: {
  locale?: LocaleData;
  onSelectCountry?: (code: CountryCode) => void;
  onDownloadClick?: () => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  const activeLocale = locale || LOCALES.NG;

  const countries: CountryOption[] = [
    { code: 'NG', name: 'Nigeria', flag: '🇳🇬' },
    { code: 'CH', name: 'Switzerland', flag: '🇨🇭' },
    { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  ];

  const currentCountry =
    countries.find((c) => c.code === activeLocale?.country?.code) || countries[0];

  const navLinks = [
    { label: activeLocale.nav.howItWorks, href: '#how-it-works' },
    { label: activeLocale.nav.groupDining, href: '#group-dining' },
    { label: activeLocale.nav.forPartners, href: '#partners' },
  ];

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLocationOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: Event, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileMenuOpen(false);
    }
  };

  return (
    <header role="banner" class="fixed top-0 left-0 w-full z-50 pt-2.5 sm:pt-4 px-2.5 sm:px-6 lg:px-8 transition-all duration-300">
      <nav role="navigation" aria-label="Main navigation" class="max-w-7xl mx-auto flex items-center justify-between bg-surface/85 backdrop-blur-xl border border-border/80 rounded-full px-3 sm:px-6 py-2 sm:py-3 shadow-warm">
        {/* Left: Logo & Country Switcher */}
        <div class="flex items-center gap-2 sm:gap-6">
          <a href="#" aria-label="Tastiq homepage" class="flex items-center gap-2 group focus-visible:rounded-full">
            <TastiqLogo size="md" />
          </a>

          {/* Country Selector Pill */}
          <div class="relative">
            <button
              onClick={() => setLocationOpen(!locationOpen)}
              aria-haspopup="listbox"
              aria-expanded={locationOpen}
              aria-controls="country-menu"
              aria-label={`Select country. Current: ${currentCountry.name}`}
              class="hidden sm:inline-flex items-center gap-2 bg-surface-2/90 hover:bg-surface-3 border border-border px-3 py-1.5 rounded-full text-xs font-semibold text-foreground-secondary transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span class="text-sm leading-none" aria-hidden="true">{currentCountry.flag}</span>
              <span class="font-bold text-foreground">{currentCountry.name}</span>
              <ChevronDown class="w-3.5 h-3.5 text-foreground-muted" aria-hidden="true" />
            </button>

            {locationOpen && (
              <div
                id="country-menu"
                role="listbox"
                aria-label="Available countries"
                class="absolute top-full mt-2 left-0 w-44 bg-surface-2 border border-border rounded-xl p-1.5 shadow-warm z-50 animate-fadeIn"
              >
                {countries.map((c) => (
                  <button
                    key={c.code}
                    role="option"
                    aria-selected={currentCountry.code === c.code}
                    onClick={() => {
                      onSelectCountry(c.code);
                      setLocationOpen(false);
                    }}
                    class={`w-full flex items-center gap-2.5 px-3 py-2 text-xs rounded-lg font-medium transition-colors cursor-pointer text-left ${
                      currentCountry.code === c.code
                        ? 'bg-primary text-white font-bold'
                        : 'text-foreground hover:bg-surface-3'
                    }`}
                  >
                    <span class="text-sm leading-none" aria-hidden="true">{c.flag}</span>
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <ul class="hidden lg:flex items-center gap-1 xl:gap-2" role="menubar">
          {navLinks.map((link) => (
            <li key={link.label} role="none">
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                role="menuitem"
                class="px-3.5 py-1.5 rounded-full text-sm font-medium text-foreground-secondary hover:text-foreground hover:bg-surface-2 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: CTA & Mobile Menu Toggle */}
        <div class="flex items-center gap-1.5 sm:gap-2.5">
          <button
            onClick={onDownloadClick}
            aria-label="Download the Tastiq mobile app"
            class="inline-flex items-center gap-1.5 sm:gap-2 bg-primary hover:bg-primary-600 active:scale-95 text-white text-xs sm:text-sm font-bold px-3 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-glow transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Smartphone class="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span>{activeLocale.nav.getApp}</span>
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            class="lg:hidden p-1.5 sm:p-2 rounded-full text-foreground-secondary hover:text-foreground hover:bg-surface-2 transition-colors focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? <X class="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" /> : <Menu class="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="region"
          aria-label="Mobile Navigation Drawer"
          class="lg:hidden mt-2 max-w-7xl mx-auto bg-surface border border-border rounded-2xl p-4 shadow-warm animate-fadeIn"
        >
          <div class="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                class="px-4 py-2.5 rounded-xl text-sm font-medium text-foreground-secondary hover:text-foreground hover:bg-surface-2 transition-colors focus-visible:ring-2 focus-visible:ring-primary"
              >
                {link.label}
              </a>
            ))}

            {/* Country Selector in Mobile Menu */}
            <div class="border-t border-border pt-3 mt-1 flex flex-col gap-2">
              <div class="px-3 py-1 text-xs font-bold text-foreground-muted uppercase tracking-wider flex items-center gap-1.5">
                <Globe class="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{activeLocale.nav.selectCountry}</span>
              </div>
              <div class="grid grid-cols-2 gap-2 px-2" role="radiogroup" aria-label="Select Country">
                {countries.map((c) => (
                  <button
                    key={c.code}
                    role="radio"
                    aria-checked={currentCountry.code === c.code}
                    onClick={() => {
                      onSelectCountry(c.code);
                      setMobileMenuOpen(false);
                    }}
                    class={`flex items-center gap-2 p-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      currentCountry.code === c.code
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-surface-2 border-border text-foreground hover:bg-surface-3'
                    }`}
                  >
                    <span class="text-sm" aria-hidden="true">{c.flag}</span>
                    <span class="truncate">{c.name}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadClick?.();
                }}
                class="w-full mt-2 flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-bold py-3 rounded-xl shadow-glow text-sm"
              >
                <Smartphone class="w-4 h-4" />
                <span>{activeLocale.nav.getApp}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
