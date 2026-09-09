import { Users, CheckCircle2, Share2, Flame } from 'lucide-preact';
import { LocaleData, LOCALES } from '../data/locales';

export function GroupDiningSection({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const g = activeLocale.groupDining;
  const venues = activeLocale.explore.meals;

  const members = [
    { name: 'Alex M.', role: 'Loves bold savory dishes', avatar: 'A', color: 'bg-amber-500' },
    { name: 'Sophie L.', role: 'High-protein & umami seeker', avatar: 'S', color: 'bg-primary' },
    { name: 'Marc B.', role: 'Gluten-free & lactose-free', avatar: 'M', color: 'bg-emerald-500' },
    { name: 'Elena K.', role: 'Prefers light balanced dishes', avatar: 'E', color: 'bg-rose-500' },
  ];

  return (
    <section id="group-dining" class="py-20 md:py-28 bg-background relative border-t border-border scroll-mt-24 sm:scroll-mt-28">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Explainer */}
          <div class="lg:col-span-6">
            <div class="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-400 mb-4">
              <Users class="w-3.5 h-3.5" />
              <span>{g.badge}</span>
            </div>
            <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
              {g.title}
            </h2>
            <p class="mt-4 text-base sm:text-lg text-foreground-secondary leading-relaxed">
              {g.p1}
            </p>
            <p class="mt-3 text-base text-foreground-secondary leading-relaxed">
              {g.p2}
            </p>

            <div class="mt-8 space-y-3.5">
              {g.points.map((p) => (
                <div key={p.title} class="flex items-start gap-3">
                  <div class="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <CheckCircle2 class="w-4 h-4" />
                  </div>
                  <div>
                    <span class="text-sm font-bold text-foreground">{p.title}:</span>
                    <span class="text-xs sm:text-sm text-foreground-secondary ml-1.5">
                      {p.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Session Mockup */}
          <div class="lg:col-span-6">
            <div class="bg-surface rounded-3xl border border-border-strong p-4 sm:p-6 md:p-8 shadow-warm">
              <div class="flex items-center justify-between border-b border-border/80 pb-4 mb-6">
                <div>
                  <div class="text-xs font-bold text-primary-400 uppercase tracking-wider">{g.sessionLabel}</div>
                  <h3 class="text-lg font-extrabold text-foreground">{g.sessionTitle}</h3>
                </div>
                <button class="inline-flex items-center gap-1.5 bg-surface-2 hover:bg-surface-3 border border-border px-3 py-1.5 rounded-full text-xs font-semibold text-foreground cursor-pointer">
                  <Share2 class="w-3.5 h-3.5 text-primary" />
                  <span>{g.inviteButton}</span>
                </button>
              </div>

              {/* Members Row */}
              <div class="mb-6">
                <div class="text-xs font-semibold text-foreground-muted mb-2">Connected Taste Profiles (4/4):</div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {members.map((m) => (
                    <div key={m.name} class="bg-surface-2 border border-border rounded-xl p-2.5 text-center">
                      <div class={`w-8 h-8 ${m.color} text-white font-bold rounded-full mx-auto mb-1 flex items-center justify-center text-xs`}>
                        {m.avatar}
                      </div>
                      <div class="text-xs font-extrabold text-foreground">{m.name}</div>
                      <div class="text-[10px] text-foreground-muted leading-tight mt-0.5 truncate">{m.role}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Harmony Score */}
              <div class="bg-surface-2/90 border border-primary/30 rounded-2xl p-4 mb-6 flex items-center justify-between shadow-glow">
                <div>
                  <span class="text-xs font-bold text-primary-400 uppercase tracking-wide block">
                    {g.harmonyLabel}
                  </span>
                  <span class="text-2xl font-black text-foreground">{g.harmonyStatus}</span>
                </div>
                <div class="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black text-lg">
                  96%
                </div>
              </div>

              {/* Venues */}
              <div class="space-y-3">
                <div class="text-xs font-semibold text-foreground-muted">Top Harmonized Venues:</div>
                {venues.map((rec) => (
                  <div
                    key={rec.name}
                    class="bg-surface-2 hover:bg-surface-3 border border-border rounded-xl p-3.5 flex items-center justify-between gap-3 transition-colors"
                  >
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="text-sm font-extrabold text-foreground">{rec.restaurant}</span>
                        <span class="text-[10px] bg-surface-3 px-2 py-0.5 rounded text-foreground-muted">
                          {rec.cuisine}
                        </span>
                      </div>
                      <p class="text-xs text-foreground-secondary mt-1 leading-snug">
                        {rec.whyItMatches}
                      </p>
                    </div>

                    <div class="text-right shrink-0">
                      <div class="text-xs font-black text-primary flex items-center gap-1 justify-end">
                        <Flame class="w-3.5 h-3.5 fill-primary" />
                        <span>{rec.match}%</span>
                      </div>
                      <span class="text-[10px] text-foreground-muted">harmony</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
