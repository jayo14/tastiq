import { TastiqLogo } from './Logo';
import { LocaleData, LOCALES } from '../data/locales';

export function Footer({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const f = activeLocale.footer;

  const products = [
    { label: activeLocale.nav.aiQuiz, href: '#ai-assistant' },
    { label: activeLocale.nav.tasteDiscovery, href: '#explore' },
    { label: activeLocale.nav.groupDining, href: '#group-dining' },
    { label: activeLocale.nav.howItWorks, href: '#how-it-works' },
    { label: activeLocale.nav.forPartners, href: '#partners' },
  ];

  const company = [
    { label: 'About Tastiq', href: '#' },
    { label: 'Kitchen Partners', href: '#partners' },
    { label: 'Courier Fleet', href: '#partners' },
    { label: 'Careers', href: '#' },
    { label: 'Press & Media', href: '#' },
  ];

  const legal = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Hygiene & Quality', href: '#' },
    { label: 'Cookies', href: '#' },
  ];

  return (
    <footer class="bg-surface border-t border-border pt-16 pb-12 text-foreground-secondary">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand Col */}
          <div class="lg:col-span-2">
            <TastiqLogo size="md" showTagline />
            <p class="mt-4 text-xs sm:text-sm text-foreground-secondary leading-relaxed max-w-sm">
              Tastiq is the intelligent food-discovery engine built for flavor obsessives.
              Taste-aware matching, transparent culinary reasons, and rapid 24-minute delivery.
            </p>

            <div class="mt-6 flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                class="w-9 h-9 rounded-xl bg-surface-2 hover:bg-primary hover:text-white border border-border flex items-center justify-center transition-colors text-foreground"
                aria-label="X Twitter"
              >
                <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                class="w-9 h-9 rounded-xl bg-surface-2 hover:bg-primary hover:text-white border border-border flex items-center justify-center transition-colors text-foreground"
                aria-label="Instagram"
              >
                <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:col-span-3 gap-8">
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                Products
              </h4>
              <ul class="space-y-2.5 text-xs sm:text-sm">
                {products.map((p) => (
                  <li key={p.label}>
                    <a href={p.href} class="hover:text-primary transition-colors">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                Company
              </h4>
              <ul class="space-y-2.5 text-xs sm:text-sm">
                {company.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} class="hover:text-primary transition-colors">
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div class="col-span-2 sm:col-span-1">
              <h4 class="text-xs font-bold uppercase tracking-wider text-foreground mb-4">
                Legal
              </h4>
              <ul class="space-y-2.5 text-xs sm:text-sm">
                {legal.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} class="hover:text-primary transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Cuisines & Coverage Directory */}
        <div class="border-t border-border/80 pt-10 pb-8 space-y-6">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-foreground-muted block mb-3">
              {f.popularCuisinesTitle}
            </span>
            <div class="flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {(f.cuisines || []).map((c) => (
                <a key={c} href="#explore" class="hover:text-primary transition-colors">
                  {c}
                </a>
              ))}
            </div>
          </div>

          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-foreground-muted block mb-3">
              {f.coverageTitle} ({activeLocale.country.name})
            </span>
            <div class="flex flex-wrap gap-2">
              {(f.cities || []).map((city) => (
                <span
                  key={city}
                  class="bg-surface-2 border border-border/80 px-2.5 py-1 rounded-lg text-xs font-semibold text-foreground-secondary hover:text-foreground hover:border-primary/50 transition-colors"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div class="pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-foreground-muted">
          <div>
            © {new Date().getFullYear()} Tastiq Inc. All culinary rights reserved.
          </div>

          <div class="flex items-center gap-4">
            <span>{activeLocale.country.flag} {activeLocale.country.name} Network</span>
            <span>•</span>
            <span class="text-primary-400 font-medium">{f.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
