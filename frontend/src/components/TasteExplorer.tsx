import { useState } from 'preact/hooks';
import {
  Sparkles,
  Flame,
  Star,
  Clock,
  Heart,
  ShoppingBag,
  Calendar,
} from 'lucide-preact';
import { LOCALES, LocaleData, LocalizedMeal } from '../data/locales';

export function TasteExplorer({
  locale = LOCALES.NG,
  onMealSelect = () => {},
}: {
  locale?: LocaleData;
  onMealSelect?: (meal: LocalizedMeal) => void;
}) {
  const activeLocale = locale || LOCALES.NG;
  const [activeCategory, setActiveCategory] = useState('all');
  const [savedMeals, setSavedMeals] = useState<string[]>([]);
  const [activeMealInsight, setActiveMealInsight] = useState<string | null>(null);

  const toggleSave = (id: string, e: MouseEvent) => {
    e.stopPropagation();
    if (savedMeals.includes(id)) {
      setSavedMeals(savedMeals.filter((m) => m !== id));
    } else {
      setSavedMeals([...savedMeals, id]);
    }
  };

  const meals = activeLocale.explore.meals;

  const filteredMeals = activeCategory === 'all'
    ? meals
    : meals.filter((meal) => {
        if (activeCategory === 'smoky') return meal.tags.some((t) => t.toLowerCase().includes('smok') || t.toLowerCase().includes('firewood'));
        if (activeCategory === 'comfort') return meal.cuisine.toLowerCase().includes('comfort') || meal.tags.some((t) => t.toLowerCase().includes('brioche') || t.toLowerCase().includes('gruyère'));
        if (activeCategory === 'protein') return meal.tags.some((t) => t.toLowerCase().includes('protein') || meal.tags.some((t) => t.toLowerCase().includes('oméga')));
        if (activeCategory === 'umami') return meal.tags.some((t) => t.toLowerCase().includes('umami') || meal.tags.some((t) => t.toLowerCase().includes('truffe')));
        return true;
      });

  return (
    <section id="explore" class="py-20 md:py-28 relative bg-background scroll-mt-24 sm:scroll-mt-28">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div class="max-w-2xl">
            <div class="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-400 mb-3">
              <Sparkles class="w-3.5 h-3.5" />
              <span>{activeLocale.explore.badge}</span>
            </div>
            <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              {activeLocale.explore.title}
            </h2>
            <p class="mt-3 text-base sm:text-lg text-foreground-secondary leading-relaxed">
              {activeLocale.explore.subhead}
            </p>
          </div>

          <div class="text-xs text-foreground-muted font-medium flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{activeLocale.explore.coverageNotice}</span>
          </div>
        </div>

        {/* Category Pills Filter */}
        <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-8 sm:mb-10 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {activeLocale.explore.categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                class={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-primary text-white shadow-glow'
                    : 'bg-surface-2 border border-border text-foreground-secondary hover:text-foreground hover:bg-surface-3'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  class={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/30 text-white' : 'bg-surface-3 text-foreground-muted'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Food Grid */}
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredMeals.map((meal) => {
            const isSaved = savedMeals.includes(meal.id);
            const isInsightOpen = activeMealInsight === meal.id;

            return (
              <div
                key={meal.id}
                class="group bg-surface rounded-2xl sm:rounded-3xl border border-border hover:border-primary/40 p-4 transition-all duration-300 hover:shadow-warm flex flex-col justify-between"
              >
                <div>
                  {/* Image Container */}
                  <div class="relative h-52 sm:h-56 w-full rounded-2xl overflow-hidden mb-4">
                    <img
                      src={meal.image}
                      alt={meal.name}
                      class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Match Score Pill */}
                    <div class="absolute top-3 right-3 bg-surface-2/95 border border-primary/40 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-black text-primary-400 flex items-center gap-1 shadow-glow">
                      <Flame class="w-3.5 h-3.5 fill-primary text-primary" />
                      <span>{meal.match}% MATCH</span>
                    </div>

                    {/* Save Button */}
                    <button
                      onClick={(e) => toggleSave(meal.id, e)}
                      class="absolute top-3 left-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center text-foreground hover:text-red-400 transition-colors cursor-pointer"
                      aria-label="Save dish"
                    >
                      <Heart class={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>

                    {/* Delivery Time & Rating */}
                    <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold">
                      <span class="bg-background/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-foreground flex items-center gap-1">
                        <Clock class="w-3 h-3 text-primary" />
                        <span>{meal.deliveryTime}</span>
                      </span>
                      <span class="bg-background/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-foreground flex items-center gap-1">
                        <Star class="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{meal.rating}</span>
                      </span>
                    </div>
                  </div>

                  {/* Meal Info */}
                  <div class="mb-3">
                    <div class="flex items-center justify-between text-xs text-foreground-muted mb-1">
                      <span>{meal.restaurant}</span>
                      <span class="font-medium text-foreground-secondary">{meal.cuisine}</span>
                    </div>
                    <h3 class="text-base sm:text-lg font-extrabold text-foreground group-hover:text-primary-300 transition-colors leading-snug">
                      {meal.name}
                    </h3>
                    <p class="text-xs text-foreground-secondary line-clamp-2 mt-1 leading-relaxed">
                      {meal.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div class="flex flex-wrap gap-1.5 mb-4">
                    {meal.tags.map((tag) => (
                      <span
                        key={tag}
                        class="text-[10px] font-semibold bg-surface-2 border border-border/80 text-foreground-secondary px-2.5 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Insight Box */}
                  <div class="bg-surface-2/90 border border-primary/20 rounded-xl p-3 mb-4 transition-all">
                    <button
                      onClick={() => setActiveMealInsight(isInsightOpen ? null : meal.id)}
                      class="w-full flex items-center justify-between text-[11px] font-bold text-primary-400 uppercase tracking-wider text-left cursor-pointer"
                    >
                      <span class="flex items-center gap-1.5">
                        <Sparkles class="w-3 h-3 text-primary" />
                        <span>Why this fits your taste</span>
                      </span>
                      <span class="text-xs">{isInsightOpen ? '−' : '+'}</span>
                    </button>
                    <p class="text-xs text-foreground-secondary mt-1.5 leading-relaxed">
                      {meal.whyItMatches}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div class="border-t border-border/80 pt-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3">
                  <div class="shrink-0">
                    <span class="text-[10px] text-foreground-muted block leading-tight">
                      {activeLocale.explore.priceLabel}
                    </span>
                    <span class="text-sm sm:text-base font-extrabold text-foreground">{meal.price}</span>
                  </div>

                  <div class="flex items-center gap-1.5 sm:gap-2 flex-1 sm:flex-initial justify-end">
                    <button
                      onClick={() => onMealSelect(meal)}
                      class="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-primary hover:bg-primary-600 text-white font-bold text-xs px-2.5 sm:px-3.5 py-2 rounded-xl shadow-glow transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingBag class="w-3.5 h-3.5 shrink-0" />
                      <span>{activeLocale.explore.orderBtn}</span>
                    </button>
                    <button
                      onClick={() => onMealSelect(meal)}
                      class="inline-flex items-center justify-center gap-1 bg-surface-2 hover:bg-surface-3 border border-border text-foreground-secondary text-xs font-semibold px-2 sm:px-3 py-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Calendar class="w-3.5 h-3.5 shrink-0" />
                      <span>{activeLocale.explore.reserveBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
