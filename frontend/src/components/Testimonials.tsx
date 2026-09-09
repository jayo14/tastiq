import { TESTIMONIALS } from '../data/landingData';
import { Star, Flame, Quote } from 'lucide-preact';

export function Testimonials() {
  return (
    <section class="py-20 md:py-28 bg-background relative border-t border-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-400 mb-3">
            <Star class="w-3.5 h-3.5 fill-primary text-primary" />
            <span>COMMUNITY VOICES</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Loved by passionate foodies.
          </h2>
          <p class="mt-4 text-base sm:text-lg text-foreground-secondary leading-relaxed">
            See how diners across Lagos and Abuja unlocked their taste identity with Tastiq.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              class="bg-surface rounded-3xl border border-border hover:border-primary/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-warm"
            >
              <div>
                <div class="flex items-center justify-between mb-4">
                  <div class="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} class="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div class="inline-flex items-center gap-1 bg-surface-2 px-2.5 py-1 rounded-full text-xs font-bold text-primary">
                    <Flame class="w-3 h-3 fill-primary text-primary" />
                    <span>{t.matchScore}% Match Fit</span>
                  </div>
                </div>

                <p class="text-sm sm:text-base text-foreground-secondary leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div class="pt-4 border-t border-border/80">
                <div class="flex items-center gap-3 mb-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    class="w-11 h-11 rounded-full object-cover border border-primary/30"
                  />
                  <div>
                    <h4 class="text-sm font-extrabold text-foreground">{t.name}</h4>
                    <p class="text-xs text-foreground-muted">{t.role}</p>
                  </div>
                </div>

                <div class="flex flex-wrap gap-1.5">
                  {t.tasteTags.map((tag) => (
                    <span
                      key={tag}
                      class="text-[10px] font-semibold bg-surface-2 border border-border px-2 py-0.5 rounded-md text-foreground-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
