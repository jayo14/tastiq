import { useState, useEffect } from 'preact/hooks';
import {
  Sparkles,
  Search,
  ArrowRight,
  Flame,
  Star,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Users,
  ChevronRight,
} from 'lucide-preact';
import { LOCALES, LocaleData } from '../data/locales';
import { AmbientGlow, DotPattern } from './Atmosphere';

export function Hero({
  locale = LOCALES.NG,
  onExploreClick = () => {},
  onDownloadClick = () => {},
}: {
  locale?: LocaleData;
  onExploreClick?: () => void;
  onDownloadClick?: () => void;
}) {
  const activeLocale = locale || LOCALES.NG;
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const greetings = activeLocale.hero.greetings;
  const featuredMeal = activeLocale.explore.meals[0];


  useEffect(() => {
    setGreetingIndex(0);
    const timer = setInterval(() => {
      setGreetingIndex((prev) => (prev + 1) % greetings.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [greetings]);

  const handleSuggestionClick = (promptText: string) => {
    setSearchQuery(promptText);
    setTimeout(() => {
      onExploreClick();
    }, 300);
  };

  return (
    <section class="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden flex flex-col justify-center">
      {/* Ambient background glows */}
      <AmbientGlow position="top-right" className="opacity-40" />
      <AmbientGlow position="bottom-left" className="opacity-25" />
      <DotPattern opacity="opacity-15" />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Cravings Action */}
          <div class="lg:col-span-7 flex flex-col items-start text-left">
            {/* Rotating Cultural Greeting Pill */}
            <div class="inline-flex items-center gap-2.5 bg-surface-2/90 border border-primary/25 px-4 py-2 rounded-full mb-6 shadow-sm">
              <span class="inline-block w-2 h-2 rounded-full bg-primary animate-ping" />
              <span class="text-xs uppercase tracking-wider font-bold text-primary-400">
                {greetings[greetingIndex]?.lang || 'Language'}
              </span>
              <span class="text-xs text-foreground-muted">|</span>
              <span class="text-xs sm:text-sm font-semibold text-foreground transition-all duration-300">
                "{greetings[greetingIndex]?.text}"
              </span>
            </div>

            {/* Main Title */}
            <h1 class="text-3xl min-[400px]:text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-5 sm:mb-6">
              {activeLocale.hero.headlinePre}{' '}
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-400 to-amber-300">
                {activeLocale.hero.headlineHighlight}
              </span>
            </h1>

            {/* Subheading */}
            <p class="text-sm sm:text-lg lg:text-xl text-foreground-secondary leading-relaxed max-w-2xl mb-6 sm:mb-8">
              {activeLocale.hero.subhead}
            </p>

            {/* Interactive Cravings Search Bar */}
            <div class="w-full max-w-xl mb-5">
              <div class="relative flex items-center bg-surface-2 border border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 rounded-2xl p-1.5 sm:p-2 shadow-warm transition-all gap-1">
                <div class="pl-2.5 pr-1 sm:pl-3 sm:pr-2 text-primary shrink-0">
                  <Search class="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onInput={(e) => setSearchQuery((e.target as HTMLInputElement).value)}
                  placeholder={activeLocale.hero.searchPlaceholder}
                  aria-label={activeLocale.hero.searchPlaceholder}
                  class="w-full min-w-0 bg-transparent text-xs sm:text-base text-foreground placeholder-foreground-muted outline-none py-1.5 sm:py-2"
                />
                <button
                  onClick={onExploreClick}
                  aria-label={activeLocale.hero.matchButton}
                  class="inline-flex items-center gap-1 sm:gap-1.5 bg-primary hover:bg-primary-600 text-white text-xs sm:text-sm font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-glow transition-all active:scale-95 cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{activeLocale.hero.matchButton}</span>
                  <ArrowRight class="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Quick Cravings Suggestions */}
              <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-3 text-xs text-foreground-muted">
                <span class="font-medium text-foreground-secondary text-[11px] sm:text-xs">{activeLocale.hero.popularLabel}</span>
                {activeLocale.aiAssistant.prompts.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleSuggestionClick(item.prompt)}
                    class="bg-surface/80 hover:bg-surface-3 border border-border/80 hover:border-primary/40 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-foreground-secondary hover:text-primary-300 transition-colors cursor-pointer text-[11px] sm:text-xs"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* App Store & Promo Row */}
            <div class="pt-2 sm:pt-3 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full">
              <div class="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={onDownloadClick}
                  class="flex items-center justify-center sm:justify-start gap-2 bg-surface-2 hover:bg-surface-3 border border-border hover:border-primary/40 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer shadow-sm group"
                >
                  <svg class="w-4 h-4 sm:w-5 sm:h-5 fill-current text-white group-hover:text-primary transition-colors shrink-0" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.98.6-2.62 1.35-.57.65-1.06 1.72-.93 2.74 1 .08 2-.5 2.62-1.24" />
                  </svg>
                  <div class="text-left">
                    <div class="text-[9px] sm:text-[10px] uppercase text-foreground-muted leading-tight font-medium">Download on</div>
                    <div class="text-[11px] sm:text-xs font-bold text-foreground leading-tight">App Store</div>
                  </div>
                </button>

                <button
                  onClick={onDownloadClick}
                  class="flex items-center justify-center sm:justify-start gap-2 bg-surface-2 hover:bg-surface-3 border border-border hover:border-primary/40 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer shadow-sm group"
                >
                  <svg class="w-4 h-4 sm:w-5 sm:h-5 fill-current text-white group-hover:text-primary transition-colors shrink-0" viewBox="0 0 24 24">
                    <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.35 0 .68.12.94.34l12.83 8.5c.67.44.86 1.34.42 2.01-.11.17-.26.31-.42.41L5.44 21.76c-.26.17-.57.24-.88.24-.83 0-1.5-.67-1.5-1.5z" />
                  </svg>
                  <div class="text-left">
                    <div class="text-[9px] sm:text-[10px] uppercase text-foreground-muted leading-tight font-medium">Get it on</div>
                    <div class="text-[11px] sm:text-xs font-bold text-foreground leading-tight">Google Play</div>
                  </div>
                </button>
              </div>

              {/* Promo Banner Chip */}
              <div class="inline-flex items-center justify-center gap-2 bg-primary/10 border border-primary/30 px-3.5 py-2 rounded-xl text-xs text-foreground">
                <span class="font-bold text-primary-400">{activeLocale.hero.promoBadge}</span>
                <span class="text-foreground-secondary">code:</span>
                <span class="font-mono font-bold bg-surface px-2 py-0.5 rounded border border-primary/40 text-primary-300">
                  {activeLocale.hero.promoCode}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Phone Mockup with Localized Tastiq UI */}
          <div class="lg:col-span-5 relative flex justify-center lg:justify-end w-full mt-6 lg:mt-0">
            <div class="absolute w-72 h-72 sm:w-96 sm:h-96 bg-primary/20 rounded-full blur-3xl -top-8 -right-8 pointer-events-none" />

            <div class="relative w-full max-w-[285px] min-[380px]:max-w-[320px] sm:max-w-[350px] bg-surface rounded-[36px] sm:rounded-[40px] border-4 border-border-strong p-3 sm:p-3.5 shadow-2xl z-10 transition-transform duration-500 hover:scale-[1.02] mx-auto lg:mx-0">
              {/* Phone Notch */}
              <div class="w-20 sm:w-24 h-3.5 sm:h-4 bg-background rounded-full mx-auto mb-3 flex items-center justify-center">
                <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-surface-3 mr-2" />
                <div class="w-6 sm:w-8 h-1 bg-surface-3 rounded-full" />
              </div>

              {/* Screen Top Header */}
              <div class="flex items-center justify-between px-1.5 sm:px-2 mb-2.5 sm:mb-3">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-bold text-primary">
                    {activeLocale.country.flag}
                  </div>
                  <div>
                    <div class="text-[10px] sm:text-[11px] font-bold text-foreground leading-none">
                      {activeLocale.country.name} Diners
                    </div>
                    <div class="text-[8px] sm:text-[9px] text-primary-400 font-medium">
                      {activeLocale.hero.deviceHeader.profileActive}
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-1 bg-surface-3 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold text-foreground">
                  <Flame class="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" />
                  <span>{activeLocale.hero.deviceHeader.matchBadge}</span>
                </div>
              </div>

              {/* Featured Meal Card */}
              <div class="bg-surface-2 rounded-2xl overflow-hidden border border-border p-2 sm:p-2.5 mb-2.5 sm:mb-3 shadow-sm">
                <div class="relative h-36 sm:h-40 w-full rounded-xl overflow-hidden mb-2 sm:mb-2.5">
                  <img
                    src={featuredMeal.image}
                    alt={featuredMeal.name}
                    class="w-full h-full object-cover"
                  />
                  <div class="absolute top-2 right-2 bg-background/90 backdrop-blur-md px-2 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold text-primary flex items-center gap-1">
                    <Star class="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-primary text-primary" />
                    <span>{featuredMeal.rating} (219)</span>
                  </div>
                  <div class="absolute bottom-2 left-2 bg-background/90 backdrop-blur-md px-2 py-0.5 rounded-md text-[8px] sm:text-[9px] font-bold text-foreground">
                    ⚡ {featuredMeal.deliveryTime}
                  </div>
                </div>

                <div class="flex items-start justify-between gap-1 mb-1">
                  <div class="min-w-0">
                    <h4 class="text-xs sm:text-sm font-extrabold text-foreground leading-snug truncate">
                      {featuredMeal.name}
                    </h4>
                    <p class="text-[10px] sm:text-[11px] text-foreground-muted truncate">
                      {featuredMeal.restaurant} • {featuredMeal.cuisine}
                    </p>
                  </div>
                  <span class="text-xs font-extrabold text-primary-400 shrink-0">
                    {featuredMeal.price}
                  </span>
                </div>

                <div class="flex flex-wrap gap-1 my-1.5">
                  {featuredMeal.tags.map((tag) => (
                    <span key={tag} class="text-[8px] sm:text-[9px] font-medium bg-surface-3 px-1.5 sm:px-2 py-0.5 rounded text-foreground-secondary">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Why this matches you card */}
                <div class="bg-surface-3/80 border border-primary/20 rounded-xl p-2 mt-1.5 sm:mt-2">
                  <div class="flex items-center gap-1 text-[8px] sm:text-[9px] font-bold text-primary-400 uppercase tracking-wider mb-0.5">
                    <Sparkles class="w-2.5 h-2.5" />
                    <span>{activeLocale.hero.deviceHeader.whyTitle}</span>
                  </div>
                  <p class="text-[9px] sm:text-[10px] text-foreground-secondary leading-snug">
                    "{featuredMeal.whyItMatches}"
                  </p>
                </div>
              </div>

              {/* Action Button inside mockup */}
              <button class="w-full bg-primary text-white font-bold py-2 sm:py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-glow">
                <span>{activeLocale.hero.deviceHeader.orderCta}</span>
                <ChevronRight class="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Floating Badge 1: 98% Taste Fit */}
            <div class="absolute -top-3 left-0 sm:-top-4 sm:-left-8 bg-surface-2/95 border border-primary/40 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-glow z-20 animate-float flex items-center gap-2">
              <div class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-primary flex items-center justify-center text-white shrink-0">
                <Flame class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div>
                <div class="text-[11px] sm:text-xs font-extrabold text-foreground leading-tight">
                  98% {activeLocale.hero.deviceHeader.matchBadge}
                </div>
                <div class="text-[9px] sm:text-[10px] text-foreground-muted">{featuredMeal.tags[0]}</div>
              </div>
            </div>

            {/* Floating Badge 2: Group Harmony */}
            <div class="absolute -bottom-4 right-0 sm:-bottom-6 sm:-right-6 bg-surface-2/95 border border-border backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-warm z-20 animate-float-delayed flex items-center gap-2">
              <div class="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-surface-3 flex items-center justify-center text-primary-300 shrink-0">
                <Users class="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <div>
                <div class="text-[11px] sm:text-xs font-extrabold text-foreground leading-tight">
                  {activeLocale.groupDining.harmonyLabel}
                </div>
                <div class="text-[9px] sm:text-[10px] text-primary-400 font-semibold leading-tight">
                  {activeLocale.groupDining.harmonyStatus}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
