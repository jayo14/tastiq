import { useState, useEffect } from 'preact/hooks';
import { LocalizedMeal } from '../data/locales';
import { X, Flame, Star, Clock, Sparkles, CheckCircle2, ShoppingBag, Calendar, ArrowRight } from 'lucide-preact';

export function MealDetailModal({
  meal,
  onClose,
  onDownloadApp,
}: {
  meal: LocalizedMeal | null;
  onClose: () => void;
  onDownloadApp: () => void;
}) {
  if (!meal) return null;

  const [mode, setMode] = useState<'order' | 'reserve'>('order');
  const [selectedSlot, setSelectedSlot] = useState('19:30');
  const [partySize, setPartySize] = useState(2);
  const [isSuccess, setIsSuccess] = useState(false);

  const timeSlots = ['12:30', '13:30', '18:30', '19:30', '20:30', '21:00'];

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="meal-modal-title"
      class="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div class="relative w-full max-w-xl bg-surface border border-border-strong rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header with image */}
        <div class="relative h-44 sm:h-56 w-full shrink-0">
          <img src={meal.image} alt={meal.name} class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-black/60" />

          {/* Close button */}
          <button
            onClick={onClose}
            class="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            aria-label="Close dialog"
          >
            <X class="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </button>

          {/* Top badges */}
          <div class="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between">
            <div class="flex items-center gap-1.5 bg-surface-2/95 border border-primary/40 px-2.5 sm:px-3 py-1 rounded-full text-xs font-black text-primary shadow-glow">
              <Flame class="w-3.5 h-3.5 fill-primary" />
              <span>{meal.match}% TASTE FIT</span>
            </div>
            <div class="bg-surface-2/95 border border-border px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold text-foreground">
              {meal.price}
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div class="p-4 sm:p-6 overflow-y-auto flex-1">
          <div class="mb-4">
            <span class="text-xs text-foreground-muted font-medium block">
              {meal.restaurant} • {meal.cuisine}
            </span>
            <h3 id="meal-modal-title" class="text-xl sm:text-2xl font-extrabold text-foreground mt-0.5 leading-snug">
              {meal.name}
            </h3>
            <p class="text-xs sm:text-sm text-foreground-secondary mt-1.5 leading-relaxed">
              {meal.description}
            </p>
          </div>

          {/* Taste Fit Explanation Box */}
          <div class="bg-surface-2 border border-primary/30 rounded-2xl p-3.5 mb-6">
            <div class="flex items-center gap-1.5 text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">
              <Sparkles class="w-3.5 h-3.5 text-primary" />
              <span>Why Tastiq matches this to you</span>
            </div>
            <p class="text-xs text-foreground-secondary leading-relaxed">
              "{meal.whyItMatches}"
            </p>
          </div>

          {isSuccess ? (
            <div class="text-center py-6 bg-surface-2 rounded-2xl border border-emerald-500/30 p-6">
              <div class="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 class="w-6 h-6" />
              </div>
              <h4 class="text-lg font-extrabold text-foreground mb-1">
                {mode === 'order' ? 'Match Locked In!' : 'Table Reservation Held!'}
              </h4>
              <p class="text-xs text-foreground-secondary max-w-sm mx-auto mb-6">
                Open the Tastiq app to complete checkout with your ₦1,500 welcome discount and track real-time delivery GPS telemetry.
              </p>
              <button
                onClick={onDownloadApp}
                class="w-full bg-primary hover:bg-primary-600 text-white font-bold py-3 rounded-xl shadow-glow text-sm flex items-center justify-center gap-2"
              >
                <span>Download Tastiq App to Track</span>
                <ArrowRight class="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div>
              {/* Tab Selector: Order Delivery vs Reserve Table */}
              <div class="flex items-center bg-surface-2 p-1 rounded-xl border border-border mb-6">
                <button
                  onClick={() => setMode('order')}
                  class={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    mode === 'order'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-foreground-secondary hover:text-foreground'
                  }`}
                >
                  <ShoppingBag class="w-3.5 h-3.5" />
                  <span>Doorstep Delivery (22 min)</span>
                </button>
                <button
                  onClick={() => setMode('reserve')}
                  class={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    mode === 'reserve'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-foreground-secondary hover:text-foreground'
                  }`}
                >
                  <Calendar class="w-3.5 h-3.5" />
                  <span>Dine-In Reservation</span>
                </button>
              </div>

              {mode === 'order' ? (
                <div class="space-y-4">
                  <div class="flex items-center justify-between text-xs text-foreground-secondary bg-surface-2 p-3 rounded-xl border border-border">
                    <span class="flex items-center gap-1.5">
                      <Clock class="w-4 h-4 text-primary" /> Delivery ETA:
                    </span>
                    <span class="font-bold text-foreground">22 - 26 minutes to Victoria Island</span>
                  </div>

                  <button
                    onClick={handleSubmit}
                    class="w-full bg-primary hover:bg-primary-600 active:scale-95 text-white font-extrabold py-3.5 rounded-xl shadow-glow text-sm flex items-center justify-center gap-2 transition-transform cursor-pointer"
                  >
                    <span>Proceed with {meal.price} Order</span>
                    <ArrowRight class="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div class="space-y-4">
                  <div>
                    <label class="text-xs font-bold text-foreground block mb-1.5">Select Party Size:</label>
                    <div class="flex items-center gap-2">
                      {[1, 2, 4, 6, 8].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setPartySize(num)}
                          class={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            partySize === num
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-surface-2 border-border text-foreground-secondary hover:bg-surface-3'
                          }`}
                        >
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label class="text-xs font-bold text-foreground block mb-1.5">Select Tonight's Slot:</label>
                    <div class="grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          class={`py-2 rounded-lg text-xs font-bold border text-center transition-colors cursor-pointer ${
                            selectedSlot === slot
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-surface-2 border-border text-foreground-secondary hover:bg-surface-3'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    class="w-full bg-primary hover:bg-primary-600 active:scale-95 text-white font-extrabold py-3.5 rounded-xl shadow-glow text-sm flex items-center justify-center gap-2 transition-transform cursor-pointer"
                  >
                    <span>Confirm Reservation ({selectedSlot} for {partySize})</span>
                    <ArrowRight class="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
