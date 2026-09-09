import {
  Store,
  Bike,
  Users,
  ArrowRight,
  CheckCircle2,
  Bell,
  Wallet,
  ShieldCheck,
  Zap,
} from 'lucide-preact';
import { LocaleData, LOCALES } from '../data/locales';

export function PartnerNetwork({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const p = activeLocale.partners;

  return (
    <section id="partners" class="py-16 md:py-24 bg-surface-2 relative border-t border-border overflow-hidden scroll-mt-24 sm:scroll-mt-28">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div class="text-center max-w-2xl mx-auto mb-12">
          <div class="inline-flex items-center gap-2 bg-surface-3 border border-primary/30 px-3.5 py-1 rounded-full text-xs font-black text-primary uppercase tracking-wider mb-3">
            <Users class="w-3.5 h-3.5 text-primary" />
            <span>{p.badge}</span>
          </div>

          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {p.title}
          </h2>

          <p class="mt-2 text-sm sm:text-base text-foreground-secondary">
            {p.subhead}
          </p>
        </div>

        {/* 2 Enhanced Illustrated Cards (Zero Gradients) */}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Card 1: Restaurants & Food Cooks */}
          <div class="group relative bg-surface rounded-3xl border border-border hover:border-primary/60 p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-glow hover:-translate-y-1 overflow-hidden">
            <div
              class="pointer-events-none absolute inset-0 opacity-[0.07] group-hover:opacity-[0.14] transition-opacity"
              style={{
                backgroundImage: 'radial-gradient(#f36a16 1.5px, transparent 1.5px)',
                backgroundSize: '16px 16px',
              }}
              aria-hidden="true"
            />
            <div class="pointer-events-none absolute -right-6 -bottom-6 text-primary/[0.06] group-hover:text-primary/[0.12] transition-colors" aria-hidden="true">
              <Store class="w-40 h-40" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-4">
                <span class="bg-surface-2 border border-border px-3 py-1 rounded-lg text-[11px] font-extrabold text-primary uppercase tracking-wide">
                  {p.seller.tag}
                </span>
                <div class="w-10 h-10 rounded-2xl bg-surface-2 border border-border group-hover:border-primary text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                  <Store class="w-5 h-5" />
                </div>
              </div>

              <h3 class="text-xl sm:text-2xl font-black text-foreground mb-2">
                {p.seller.title}
              </h3>

              <p class="text-xs sm:text-sm text-foreground-secondary leading-relaxed mb-5">
                {p.seller.desc}
              </p>

              {/* Illustrated Mini Kitchen UI */}
              <div class="bg-surface-2 border border-border rounded-2xl p-3.5 mb-5 space-y-2.5">
                <div class="flex items-center justify-between text-[11px] font-bold pb-1.5 border-b border-border/70">
                  <span class="flex items-center gap-1.5 text-foreground">
                    <Bell class="w-3.5 h-3.5 text-primary" />
                    <span>{p.seller.alertTitle}</span>
                  </span>
                  <span class="text-[10px] bg-primary/15 text-primary font-extrabold px-2 py-0.5 rounded">
                    {p.seller.alertSub}
                  </span>
                </div>

                <div class="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>{activeLocale.explore.meals[0].name}</span>
                  <span class="text-primary font-black">{activeLocale.explore.meals[0].price}</span>
                </div>

                <div class="flex items-center justify-between text-[10px] bg-surface-3 p-2 rounded-lg border border-border/80">
                  <span class="text-foreground-secondary flex items-center gap-1">
                    <Bike class="w-3 h-3 text-primary" /> {p.seller.riderStatus}
                  </span>
                </div>

                <div class="flex items-center justify-between text-[10px] bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg text-emerald-300 font-medium">
                  <span>{p.seller.bankAlert}</span>
                </div>
              </div>

              {/* 3 Bullets */}
              <div class="space-y-2.5 mb-6">
                <div class="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                  <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong class="font-bold text-foreground">{p.seller.b1Title}</strong>
                    <span class="text-foreground-secondary ml-1">{p.seller.b1Desc}</span>
                  </div>
                </div>

                <div class="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                  <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong class="font-bold text-foreground">{p.seller.b2Title}</strong>
                    <span class="text-foreground-secondary ml-1">{p.seller.b2Desc}</span>
                  </div>
                </div>

                <div class="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                  <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong class="font-bold text-foreground">{p.seller.b3Title}</strong>
                    <span class="text-foreground-secondary ml-1">{p.seller.b3Desc}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="relative z-10 border-t border-border/80 pt-5">
              <a
                href="#download"
                class="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-extrabold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer shadow-sm"
              >
                <span>{p.seller.cta}</span>
                <ArrowRight class="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Dispatch Riders */}
          <div class="group relative bg-surface rounded-3xl border border-border hover:border-primary/60 p-5 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-glow hover:-translate-y-1 overflow-hidden">
            <div
              class="pointer-events-none absolute inset-0 opacity-[0.07] group-hover:opacity-[0.14] transition-opacity"
              style={{
                backgroundImage: 'radial-gradient(#f36a16 1.5px, transparent 1.5px)',
                backgroundSize: '16px 16px',
              }}
              aria-hidden="true"
            />
            <div class="pointer-events-none absolute -right-6 -bottom-6 text-primary/[0.06] group-hover:text-primary/[0.12] transition-colors" aria-hidden="true">
              <Bike class="w-40 h-40" />
            </div>

            <div class="relative z-10">
              <div class="flex items-center justify-between mb-4">
                <span class="bg-surface-2 border border-border px-3 py-1 rounded-lg text-[11px] font-extrabold text-primary uppercase tracking-wide">
                  {p.rider.tag}
                </span>
                <div class="w-10 h-10 rounded-2xl bg-surface-2 border border-border group-hover:border-primary text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shadow-sm">
                  <Bike class="w-5 h-5" />
                </div>
              </div>

              <h3 class="text-xl sm:text-2xl font-black text-foreground mb-2">
                {p.rider.title}
              </h3>

              <p class="text-xs sm:text-sm text-foreground-secondary leading-relaxed mb-5">
                {p.rider.desc}
              </p>

              {/* Illustrated Mini Rider App UI */}
              <div class="bg-surface-2 border border-border rounded-2xl p-3.5 mb-5 space-y-2.5">
                <div class="flex items-center justify-between text-[11px] font-bold pb-1.5 border-b border-border/70">
                  <span class="flex items-center gap-1.5 text-foreground">
                    <Wallet class="w-3.5 h-3.5 text-primary" />
                    <span>{p.rider.walletTitle}</span>
                  </span>
                  <span class="text-[10px] bg-emerald-500/20 text-emerald-400 font-extrabold px-2 py-0.5 rounded">
                    Active • Online
                  </span>
                </div>

                <div class="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>{p.rider.tripsText}</span>
                </div>

                <div class="flex items-center justify-between text-[10px] bg-surface-3 p-2 rounded-lg border border-border/80">
                  <span class="text-foreground-secondary flex items-center gap-1">
                    <Zap class="w-3 h-3 text-primary" /> {p.rider.nextDrop}
                  </span>
                </div>

                <div class="flex items-center justify-between text-[10px] bg-primary/10 border border-primary/20 px-2.5 py-1.5 rounded-lg text-primary font-medium">
                  <span class="flex items-center gap-1">
                    <ShieldCheck class="w-3 h-3" /> {p.rider.guarantee}
                  </span>
                </div>
              </div>

              {/* 3 Bullets */}
              <div class="space-y-2.5 mb-6">
                <div class="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                  <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong class="font-bold text-foreground">{p.rider.b1Title}</strong>
                    <span class="text-foreground-secondary ml-1">{p.rider.b1Desc}</span>
                  </div>
                </div>

                <div class="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                  <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong class="font-bold text-foreground">{p.rider.b2Title}</strong>
                    <span class="text-foreground-secondary ml-1">{p.rider.b2Desc}</span>
                  </div>
                </div>

                <div class="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                  <CheckCircle2 class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong class="font-bold text-foreground">{p.rider.b3Title}</strong>
                    <span class="text-foreground-secondary ml-1">{p.rider.b3Desc}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="relative z-10 border-t border-border/80 pt-5">
              <a
                href="#download"
                class="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-extrabold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer shadow-sm"
              >
                <span>{p.rider.cta}</span>
                <ArrowRight class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <p class="text-center text-xs text-foreground-muted mt-6">
          {p.helpText}
        </p>
      </div>
    </section>
  );
}
