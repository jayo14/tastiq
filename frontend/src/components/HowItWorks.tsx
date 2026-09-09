import {
  Sparkles,
  Sliders,
  Flame,
  Bike,
  Check,
  Clock,
  MapPin,
  ChefHat,
  ShieldCheck,
  Zap,
} from 'lucide-preact';
import { LOCALES, LocaleData } from '../data/locales';

export function HowItWorks({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const steps = activeLocale.howItWorks.steps;

  return (
    <section id="how-it-works" class="py-16 md:py-24 bg-surface-2/40 relative border-t border-border overflow-hidden scroll-mt-24 sm:scroll-mt-28">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div class="text-center max-w-2xl mx-auto mb-14">
          <div class="inline-flex items-center gap-2 bg-surface-3 border border-primary/30 px-3.5 py-1 rounded-full text-xs font-black text-primary uppercase tracking-wider mb-3">
            <Sparkles class="w-3.5 h-3.5 text-primary" />
            <span>{activeLocale.howItWorks.badge}</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {activeLocale.howItWorks.title}
          </h2>
          <p class="mt-2 text-sm sm:text-base text-foreground-secondary">
            {activeLocale.howItWorks.subhead}
          </p>
        </div>


        {/* 3 Illustrated Step Cards (Zero Gradients) */}
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Step 1 */}
          <div class="group relative bg-surface rounded-3xl border border-border hover:border-primary/70 p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-glow hover:-translate-y-1 overflow-hidden">
            <div
              class="pointer-events-none absolute inset-0 opacity-[0.07] group-hover:opacity-[0.14] transition-opacity"
              style={{
                backgroundImage: 'radial-gradient(#f36a16 1.5px, transparent 1.5px)',
                backgroundSize: '16px 16px',
              }}
              aria-hidden="true"
            />
            <div class="pointer-events-none absolute -right-6 -bottom-6 text-primary/[0.06] group-hover:text-primary/[0.12] transition-colors" aria-hidden="true">
              <Sliders class="w-36 h-36" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-5">
                <span class="text-xs font-black uppercase tracking-wider text-primary bg-surface-2 border border-primary/30 px-3 py-1 rounded-lg">
                  {steps[0].num}
                </span>
                <div class="w-11 h-11 rounded-2xl bg-surface-2 border border-border group-hover:border-primary text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                  <Sliders class="w-5 h-5" />
                </div>
              </div>

              <h3 class="text-xl font-black text-foreground mb-2">
                {steps[0].title}
              </h3>
              <p class="text-xs sm:text-sm text-foreground-secondary leading-relaxed mb-6">
                {steps[0].description}
              </p>
            </div>

            {/* Mini UI Step 1 */}
            <div class="relative z-10 bg-surface-2 border border-border rounded-2xl p-4 space-y-3">
              <div class="flex items-center justify-between text-[11px] font-bold text-foreground-muted pb-1 border-b border-border/60">
                <span class="flex items-center gap-1.5 text-foreground">
                  <ChefHat class="w-3.5 h-3.5 text-primary" />
                  <span>{steps[0].previewTitle}</span>
                </span>
                <span class="text-emerald-400 font-bold flex items-center gap-1">
                  <Check class="w-3 h-3" /> {steps[0].previewStatus}
                </span>
              </div>

              <div class="space-y-2 text-[11px]">
                <div>
                  <div class="flex justify-between text-[10px] text-foreground-secondary mb-1">
                    <span>Intensity Level</span>
                    <span class="font-bold text-primary">95%</span>
                  </div>
                  <div class="h-2 w-full bg-surface-3 rounded-full overflow-hidden p-0.5 border border-border/80">
                    <div class="h-full bg-primary rounded-full w-[95%]" />
                  </div>
                </div>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-1">
                {steps[0].tags.map((tag) => (
                  <span key={tag} class="text-[11px] font-bold bg-primary text-white px-2.5 py-0.5 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div class="group relative bg-surface rounded-3xl border border-border hover:border-primary/70 p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-glow hover:-translate-y-1 overflow-hidden">
            <div
              class="pointer-events-none absolute inset-0 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity"
              style={{
                backgroundImage: 'radial-gradient(#f36a16 1.5px, transparent 1.5px)',
                backgroundSize: '16px 16px',
              }}
              aria-hidden="true"
            />
            <div class="pointer-events-none absolute -right-6 -bottom-6 text-primary/[0.06] group-hover:text-primary/[0.12] transition-colors" aria-hidden="true">
              <Flame class="w-36 h-36" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-5">
                <span class="text-xs font-black uppercase tracking-wider text-primary bg-surface-2 border border-primary/30 px-3 py-1 rounded-lg">
                  {steps[1].num}
                </span>
                <div class="w-11 h-11 rounded-2xl bg-surface-2 border border-border group-hover:border-primary text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                  <Flame class="w-5 h-5" />
                </div>
              </div>

              <h3 class="text-xl font-black text-foreground mb-2">
                {steps[1].title}
              </h3>
              <p class="text-xs sm:text-sm text-foreground-secondary leading-relaxed mb-6">
                {steps[1].description}
              </p>
            </div>

            {/* Mini UI Step 2 */}
            <div class="relative z-10 bg-surface-2 border border-border rounded-2xl p-4 space-y-3">
              <div class="flex items-center justify-between pb-1 border-b border-border/60">
                <span class="text-[11px] font-extrabold text-foreground flex items-center gap-1.5">
                  <Sparkles class="w-3.5 h-3.5 text-primary" />
                  <span>{steps[1].previewTitle}</span>
                </span>
                <div class="flex items-center gap-1 bg-surface-3 border border-primary/50 text-primary font-black text-xs px-2.5 py-0.5 rounded-full shadow-sm">
                  <Flame class="w-3.5 h-3.5 fill-primary" />
                  <span>{steps[1].previewStatus}</span>
                </div>
              </div>

              <div class="flex items-center justify-between text-xs font-bold text-foreground">
                <span>{steps[1].tags[0]}</span>
                <span class="text-primary font-black">{steps[1].tags[1]}</span>
              </div>

              <div class="bg-surface-3 border border-border/80 rounded-xl p-2.5 flex items-start gap-2">
                <Zap class="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                <p class="text-[11px] text-foreground-secondary leading-snug">
                  "Culinary notes and textures align with your flavor preferences."
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div class="group relative bg-surface rounded-3xl border border-border hover:border-primary/70 p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-glow hover:-translate-y-1 overflow-hidden">
            <div
              class="pointer-events-none absolute inset-0 opacity-[0.07] group-hover:opacity-[0.14] transition-opacity"
              style={{
                backgroundImage: 'radial-gradient(#f36a16 1.5px, transparent 1.5px)',
                backgroundSize: '16px 16px',
              }}
              aria-hidden="true"
            />
            <div class="pointer-events-none absolute -right-6 -bottom-6 text-primary/[0.06] group-hover:text-primary/[0.12] transition-colors" aria-hidden="true">
              <Bike class="w-36 h-36" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-5">
                <span class="text-xs font-black uppercase tracking-wider text-primary bg-surface-2 border border-primary/30 px-3 py-1 rounded-lg">
                  {steps[2].num}
                </span>
                <div class="w-11 h-11 rounded-2xl bg-surface-2 border border-border group-hover:border-primary text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                  <Bike class="w-5 h-5" />
                </div>
              </div>

              <h3 class="text-xl font-black text-foreground mb-2">
                {steps[2].title}
              </h3>
              <p class="text-xs sm:text-sm text-foreground-secondary leading-relaxed mb-6">
                {steps[2].description}
              </p>
            </div>

            {/* Mini UI Step 3 */}
            <div class="relative z-10 bg-surface-2 border border-border rounded-2xl p-4 space-y-3">
              <div class="flex items-center justify-between pb-1 border-b border-border/60">
                <span class="text-[11px] font-bold text-foreground flex items-center gap-1.5">
                  <Clock class="w-3.5 h-3.5 text-primary" />
                  <span>{steps[2].previewTitle}</span>
                </span>
                <span class="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded">
                  {steps[2].previewStatus}
                </span>
              </div>

              <div class="relative flex items-center justify-between px-2 pt-1 pb-1">
                <div class="absolute left-6 right-6 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-border-strong" />
                <div class="relative z-10 w-7 h-7 rounded-full bg-surface-3 border border-border text-foreground flex items-center justify-center text-[10px] font-bold">
                  🍳
                </div>
                <div class="relative z-10 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
                  <Bike class="w-4 h-4" />
                </div>
                <div class="relative z-10 w-7 h-7 rounded-full bg-surface-3 border border-border text-foreground flex items-center justify-center text-primary">
                  <MapPin class="w-4 h-4" />
                </div>
              </div>

              <div class="flex items-center justify-between text-[10px] text-foreground-muted px-1">
                <span>{steps[2].tags[0]}</span>
                <span class="text-foreground font-bold flex items-center gap-1">
                  <ShieldCheck class="w-3 h-3 text-emerald-400" /> {steps[2].tags[1]}
                </span>
                <span>{steps[2].tags[2]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
