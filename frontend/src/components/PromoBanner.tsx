import { useState } from 'preact/hooks';
import { Copy, Check, Flame } from 'lucide-preact';
import { LocaleData, LOCALES } from '../data/locales';

export function PromoBanner({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const [copied, setCopied] = useState(false);
  const code = activeLocale.hero.promoCode;

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const p = activeLocale.promoBanner;

  return (
    <section class="py-12 bg-background relative border-t border-border overflow-hidden">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative bg-surface border border-primary/40 rounded-3xl p-6 sm:p-10 text-center shadow-glow overflow-hidden">
          <div class="relative z-10">
            <div class="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 px-3 py-1 rounded-full text-xs font-bold text-primary-300 mb-4">
              <Flame class="w-3.5 h-3.5 fill-primary text-primary" />
              <span>{p.badge}</span>
            </div>

            <h3 class="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-2">
              {p.titlePre} <span class="text-primary-400">{p.titleHighlight}</span> {p.titlePost}
            </h3>
            <p class="text-sm sm:text-base text-foreground-secondary max-w-lg mx-auto mb-6">
              {p.subhead}
            </p>

            <div class="inline-flex items-center gap-3 bg-surface-3/90 border border-primary/50 rounded-2xl p-2 sm:p-2.5 shadow-sm">
              <span class="font-mono text-base sm:text-xl font-black text-primary px-3 tracking-wider">
                {code}
              </span>
              <button
                onClick={copyCode}
                aria-label={`Copy discount code ${code} to clipboard`}
                class="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-600 active:scale-95 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {copied ? (
                  <>
                    <Check class="w-4 h-4" aria-hidden="true" />
                    <span>{p.buttonCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy class="w-4 h-4" aria-hidden="true" />
                    <span>{p.buttonCopy}</span>
                  </>
                )}
              </button>
              <div class="sr-only" aria-live="polite">
                {copied ? `Discount code ${code} copied to clipboard.` : ''}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
