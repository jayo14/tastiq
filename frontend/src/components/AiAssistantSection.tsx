import { useState, useEffect } from 'preact/hooks';
import {
  Sparkles,
  Mic,
  Send,
  Flame,
  Clock,
} from 'lucide-preact';
import { LocaleData, LocalizedMeal, LOCALES } from '../data/locales';

export function AiAssistantSection({ locale = LOCALES.NG }: { locale?: LocaleData }) {
  const activeLocale = locale || LOCALES.NG;
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);
  const [inputQuery, setInputQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [activeResponse, setActiveResponse] = useState<LocalizedMeal>(activeLocale.explore.meals[0]);

  useEffect(() => {
    setActiveResponse(activeLocale.explore.meals[0]);
    setSelectedPromptIndex(0);
  }, [activeLocale]);

  const handlePromptSelect = (index: number) => {
    setSelectedPromptIndex(index);
    setIsThinking(true);
    setTimeout(() => {
      const meal = activeLocale.explore.meals[index % activeLocale.explore.meals.length];
      setActiveResponse(meal);
      setIsThinking(false);
    }, 450);
  };

  const handleCustomSubmit = (e: Event) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;
    setIsThinking(true);
    setTimeout(() => {
      const found = activeLocale.explore.meals.find((m) =>
        m.name.toLowerCase().includes(inputQuery.toLowerCase()) ||
        m.tags.some((t) => t.toLowerCase().includes(inputQuery.toLowerCase()))
      ) || activeLocale.explore.meals[0];
      setActiveResponse(found);
      setIsThinking(false);
    }, 500);
  };

  return (
    <section id="ai-assistant" class="py-20 md:py-28 relative bg-surface border-t border-border overflow-hidden scroll-mt-24 sm:scroll-mt-28">
      <div class="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div class="text-center max-w-3xl mx-auto mb-14">
          <div class="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-bold text-primary-400 mb-3 shadow-glow">
            <Sparkles class="w-3.5 h-3.5" />
            <span>{activeLocale.aiAssistant.badge}</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            {activeLocale.aiAssistant.title}
          </h2>
          <p class="mt-4 text-base sm:text-lg text-foreground-secondary leading-relaxed">
            {activeLocale.aiAssistant.subhead}
          </p>
        </div>

        {/* Interactive Chat Simulator */}
        <div class="max-w-4xl mx-auto bg-surface-2 rounded-3xl border border-border-strong shadow-warm overflow-hidden p-3.5 sm:p-6 md:p-8">
          <div class="flex items-center justify-between border-b border-border/80 pb-4 mb-6">
            <div class="flex items-center gap-3">
              <div class="relative w-10 h-10 rounded-2xl bg-primary flex items-center justify-center text-background font-black text-xl shadow-glow">
                <span>T</span>
                <span class="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-surface-2 rounded-full" />
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-sm font-extrabold text-foreground">{activeLocale.aiAssistant.assistantTitle}</span>
                  <span class="text-[10px] bg-primary/20 text-primary-300 px-2 py-0.5 rounded-full font-bold">
                    {activeLocale.aiAssistant.assistantTag}
                  </span>
                </div>
                <span class="text-xs text-foreground-muted">{activeLocale.country.name} Network</span>
              </div>
            </div>

            <div class="flex items-center gap-2 text-xs text-foreground-muted">
              <span class="inline-block w-2 h-2 rounded-full bg-primary animate-ping" />
              <span class="font-medium hidden sm:inline">{activeLocale.aiAssistant.listeningText}</span>
            </div>
          </div>

          {/* Quick Prompts */}
          <div class="mb-6">
            <div class="text-xs font-semibold text-foreground-muted mb-2">{activeLocale.aiAssistant.trySampleLabel}</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeLocale.aiAssistant.prompts.map((s, idx) => (
                <button
                  key={s.label}
                  onClick={() => handlePromptSelect(idx)}
                  class={`text-left p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    selectedPromptIndex === idx
                      ? 'bg-surface-3 border-primary text-foreground shadow-sm'
                      : 'bg-surface border-border/80 text-foreground-secondary hover:text-foreground hover:bg-surface-3'
                  }`}
                >
                  <span class="truncate">"{s.prompt}"</span>
                  <span class="text-[10px] font-bold text-primary shrink-0 bg-primary/10 px-2 py-0.5 rounded-md">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Feed */}
          <div class="space-y-4 mb-6">
            <div class="flex justify-end">
              <div class="max-w-md bg-primary text-white rounded-2xl rounded-tr-none px-4 py-3 text-sm shadow-md font-medium">
                "{activeLocale.aiAssistant.prompts[selectedPromptIndex]?.prompt || activeLocale.aiAssistant.prompts[0]?.prompt}"
              </div>
            </div>

            <div class="flex gap-3">
              <div class="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                T
              </div>

              {isThinking ? (
                <div class="bg-surface rounded-2xl rounded-tl-none border border-border p-4 flex items-center gap-2 text-xs text-foreground-muted">
                  <div class="flex items-center gap-1">
                    <span class="w-2 h-2 rounded-full bg-primary animate-bounce" />
                    <span class="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                    <span class="w-2 h-2 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
                  </div>
                  <span>{activeLocale.aiAssistant.evaluatingText}</span>
                </div>
              ) : (
                <div class="max-w-xl bg-surface rounded-2xl rounded-tl-none border border-border p-4 sm:p-5 shadow-warm">
                  <div class="flex items-center justify-between gap-2 mb-3">
                    <div class="flex items-center gap-1.5 text-xs font-bold text-primary-400">
                      <Sparkles class="w-3.5 h-3.5" />
                      <span>{activeLocale.aiAssistant.matchFoundLabel}</span>
                    </div>
                    <div class="flex items-center gap-1 bg-surface-2 border border-primary/30 px-2.5 py-0.5 rounded-full text-xs font-extrabold text-primary shadow-glow">
                      <Flame class="w-3.5 h-3.5 fill-primary" />
                      <span>{activeResponse.match}% MATCH</span>
                    </div>
                  </div>

                  <div class="flex flex-col sm:flex-row gap-4 mb-3">
                    <img
                      src={activeResponse.image}
                      alt={activeResponse.name}
                      class="w-full sm:w-28 h-28 object-cover rounded-xl shrink-0"
                    />
                    <div>
                      <div class="text-xs text-foreground-muted font-medium">{activeResponse.restaurant}</div>
                      <h4 class="text-base font-extrabold text-foreground leading-snug">
                        {activeResponse.name}
                      </h4>
                      <p class="text-xs text-foreground-secondary mt-1 leading-relaxed">
                        {activeResponse.description}
                      </p>
                      <div class="flex items-center gap-3 mt-2 text-xs font-bold">
                        <span class="text-primary-400">{activeResponse.price}</span>
                        <span class="text-foreground-muted">•</span>
                        <span class="text-foreground-secondary flex items-center gap-1">
                          <Clock class="w-3 h-3 text-primary" /> {activeResponse.deliveryTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div class="bg-surface-2 border border-primary/20 rounded-xl p-3 text-xs text-foreground-secondary">
                    <strong class="text-primary-400 block mb-0.5">{activeLocale.aiAssistant.whyLabel}</strong>
                    "{activeResponse.whyItMatches}"
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleCustomSubmit} class="relative flex items-center bg-surface border border-border focus-within:border-primary rounded-2xl p-2 transition-all">
            <button
              type="button"
              class="p-2 text-foreground-muted hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
              aria-label="Activate voice craving input"
            >
              <Mic class="w-5 h-5" aria-hidden="true" />
            </button>
            <input
              type="text"
              value={inputQuery}
              onInput={(e) => setInputQuery((e.target as HTMLInputElement).value)}
              placeholder={activeLocale.aiAssistant.inputPlaceholder}
              aria-label="Describe what craving or food flavor you are looking for"
              class="w-full bg-transparent text-xs sm:text-sm text-foreground placeholder-foreground-muted outline-none px-2 py-1"
            />
            <button
              type="submit"
              aria-label="Send craving prompt to AI"
              class="bg-primary hover:bg-primary-600 active:scale-95 text-white p-2.5 rounded-xl shadow-glow transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Send class="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
