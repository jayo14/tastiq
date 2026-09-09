import { Flame } from 'lucide-preact';
import { LOCALES, LocaleData } from '../data/locales';

export function StatsBar({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const statItems = [
    activeLocale.stats.profiles,
    activeLocale.stats.accuracy,
    activeLocale.stats.delivery,
    activeLocale.stats.satisfaction,
  ];

  const highlights = activeLocale.stats.ticker;


  return (
    <section class="border-y border-border bg-surface/50 py-10 relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-center">
          {statItems.map((stat, idx) => (
            <div key={idx} class="flex flex-col items-center">
              <span class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight mb-1">
                {stat.value}
              </span>
              <span class="text-xs sm:text-sm font-medium text-foreground-secondary">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Ticker */}
      <div class="relative w-full overflow-hidden py-2 bg-surface-2/60 border-t border-border/60">
        <div class="animate-marquee flex items-center gap-6 text-xs sm:text-sm font-semibold text-foreground-secondary whitespace-nowrap">
          {highlights.concat(highlights).map((item, i) => (
            <span key={i} class="inline-flex items-center gap-2">
              <Flame class="w-3.5 h-3.5 text-primary" />
              <span>{item}</span>
              <span class="text-border-strong">•</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
