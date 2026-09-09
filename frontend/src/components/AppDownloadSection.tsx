import { Star, ShieldCheck, Sparkles, Flame } from 'lucide-preact';
import { LocaleData, LOCALES } from '../data/locales';

export function AppDownloadSection({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const d = activeLocale.appDownload;

  return (
    <section class="py-20 md:py-28 bg-surface relative border-t border-border overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="bg-surface-2 border border-primary/30 rounded-3xl sm:rounded-[40px] p-5 sm:p-10 lg:p-16 shadow-warm overflow-hidden">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div class="lg:col-span-7">
              <div class="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-400 mb-6">
                <Sparkles class="w-3.5 h-3.5" />
                <span>{d.badge}</span>
              </div>

              <h2 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-tight mb-6">
                {d.titlePre}{' '}
                <span class="text-primary-400">{d.titleHighlight}</span>
              </h2>

              <p class="text-base sm:text-lg text-foreground-secondary leading-relaxed mb-8 max-w-xl">
                {d.subhead}
              </p>

              {/* Download Buttons */}
              <div class="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8">
                <a
                  href="#download"
                  class="flex items-center justify-center sm:justify-start gap-3 bg-foreground hover:bg-primary text-background hover:text-white px-5 py-3.5 sm:py-3 rounded-2xl transition-all duration-300 shadow-warm cursor-pointer group w-full sm:w-auto"
                >
                  <svg class="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.98.6-2.62 1.35-.57.65-1.06 1.72-.93 2.74 1 .08 2-.5 2.62-1.24" />
                  </svg>
                  <div class="text-left">
                    <div class="text-[10px] uppercase opacity-75 font-semibold leading-tight">Available on</div>
                    <div class="text-sm font-extrabold leading-tight">{d.appStore}</div>
                  </div>
                </a>

                <a
                  href="#download"
                  class="flex items-center justify-center sm:justify-start gap-3 bg-foreground hover:bg-primary text-background hover:text-white px-5 py-3.5 sm:py-3 rounded-2xl transition-all duration-300 shadow-warm cursor-pointer group w-full sm:w-auto"
                >
                  <svg class="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.35 0 .68.12.94.34l12.83 8.5c.67.44.86 1.34.42 2.01-.11.17-.26.31-.42.41L5.44 21.76c-.26.17-.57.24-.88.24-.83 0-1.5-.67-1.5-1.5z" />
                  </svg>
                  <div class="text-left">
                    <div class="text-[10px] uppercase opacity-75 font-semibold leading-tight">Get it on</div>
                    <div class="text-sm font-extrabold leading-tight">{d.googlePlay}</div>
                  </div>
                </a>
              </div>

              {/* Trust highlights */}
              <div class="flex items-center gap-6 text-xs text-foreground-muted">
                <div class="flex items-center gap-1.5">
                  <Star class="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span class="font-bold text-foreground">{d.ratingText}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <ShieldCheck class="w-4 h-4 text-emerald-400" />
                  <span class="font-medium">{d.freeOnboarding}</span>
                </div>
              </div>
            </div>

            {/* Right: QR Code & Mobile Showcase Card */}
            <div class="lg:col-span-5 flex flex-col sm:flex-row items-center justify-center gap-6">
              <div class="bg-surface p-6 rounded-3xl border border-border shadow-warm text-center max-w-[220px]">
                <div class="w-40 h-40 bg-white p-3 rounded-2xl mx-auto mb-3 flex items-center justify-center">
                  <svg class="w-full h-full text-black" viewBox="0 0 100 100" fill="currentColor">
                    <path d="M0 0h35v35H0V0zm5 5v25h25V5H5zM65 0h35v35H65V0zm5 5v25h25V5H70zM0 65h35v35H0V65zm5 5v25h25V70H5zM45 10h10v10H45V10zm0 25h10v10H45V35zm10 20h10v10H55V55zm-10 15h10v10H45V70zm25-15h10v10H70V55zm15 15h15v15H85V70zm-15 15h15v15H70V85zm15-30h10v10H85V55zM10 10h15v15H10V10zm70 0h15v15H80V10zM10 80h15v15H10V80z" />
                  </svg>
                </div>
                <div class="text-xs font-bold text-foreground mb-0.5">{d.scanTitle}</div>
                <div class="text-[10px] text-foreground-muted">{d.scanSubtitle}</div>
              </div>

              <div class="bg-surface-3 p-5 rounded-3xl border border-primary/30 max-w-[220px] shadow-glow text-left">
                <div class="w-8 h-8 rounded-xl bg-primary text-background font-black flex items-center justify-center text-sm mb-3">
                  {activeLocale.country.flag}
                </div>
                <div class="text-xs font-extrabold text-foreground mb-1">
                  {activeLocale.country.name} Network
                </div>
                <div class="text-[11px] text-foreground-secondary leading-relaxed mb-3">
                  "{activeLocale.explore.meals[0].name} ready for instant match."
                </div>
                <div class="text-[10px] font-bold text-primary flex items-center gap-1">
                  <Flame class="w-3 h-3 fill-primary" />
                  <span>98% Match Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
