import { useState } from 'preact/hooks';
import { ChevronDown, HelpCircle } from 'lucide-preact';
import { LocaleData, LOCALES } from '../data/locales';

export function FaqSection({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faq = activeLocale.faq;

  return (
    <section class="py-20 md:py-28 bg-surface-2/40 relative border-t border-border">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <div class="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-400 mb-3">
            <HelpCircle class="w-3.5 h-3.5" />
            <span>{faq.badge}</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            {faq.title}
          </h2>
          <p class="mt-4 text-base text-foreground-secondary">
            {faq.subhead}
          </p>
        </div>

        <div class="space-y-4">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={item.q}
                class="bg-surface rounded-2xl border border-border overflow-hidden transition-all"
              >
                <button
                  id={`faq-question-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-surface-2/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span class="text-base sm:text-lg font-bold text-foreground">
                    {item.q}
                  </span>
                  <ChevronDown
                    class={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    class="px-5 pb-5 sm:px-6 sm:pb-6 text-sm sm:text-base text-foreground-secondary leading-relaxed border-t border-border/60 pt-4"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
