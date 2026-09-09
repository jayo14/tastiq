import { useState, useEffect } from 'preact/hooks';
import { X, Smartphone, QrCode, CheckCircle2, ArrowRight } from 'lucide-preact';
import { TastiqLogo } from './Logo';

export function DownloadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSendLink = (e: Event) => {
    e.preventDefault();
    if (phone) {
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setPhone('');
      }, 3500);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
    >
      <div class="relative w-full max-w-md bg-surface border border-border-strong rounded-3xl p-6 sm:p-8 shadow-2xl">
        <button
          onClick={onClose}
          class="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-2 text-foreground-secondary hover:text-foreground flex items-center justify-center transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          aria-label="Close download dialog"
        >
          <X class="w-5 h-5" aria-hidden="true" />
        </button>

        <div class="text-center mb-6">
          <div class="inline-block mb-3">
            <TastiqLogo size="md" />
          </div>
          <h3 id="download-modal-title" class="text-xl font-extrabold text-foreground">Get the Tastiq App</h3>
          <p class="text-xs text-foreground-secondary mt-1">
            Personal food discovery, AI craving match, and 24-minute delivery in your pocket.
          </p>
        </div>

        {/* QR Code Container */}
        <div class="bg-surface-2 p-4 rounded-2xl border border-border text-center mb-6">
          <div class="w-36 h-36 bg-white p-2.5 rounded-xl mx-auto mb-2.5 flex items-center justify-center">
            <svg class="w-full h-full text-black" viewBox="0 0 100 100" fill="currentColor">
              <path d="M0 0h35v35H0V0zm5 5v25h25V5H5zM65 0h35v35H65V0zm5 5v25h25V5H70zM0 65h35v35H0V65zm5 5v25h25V70H5zM45 10h10v10H45V10zm0 25h10v10H45V35zm10 20h10v10H55V55zm-10 15h10v10H45V70zm25-15h10v10H70V55zm15 15h15v15H85V70zm-15 15h15v15H70V85zm15-30h10v10H85V55zM10 10h15v15H10V10zm70 0h15v15H80V10zM10 80h15v15H10V80z" />
            </svg>
          </div>
          <p class="text-[11px] font-bold text-foreground">Scan with your smartphone camera</p>
        </div>

        {/* Store Links */}
        <div class="grid grid-cols-2 gap-3 mb-5">
          <a
            href="#"
            class="flex items-center justify-center gap-2 bg-surface-2 hover:bg-surface-3 border border-border p-3 rounded-xl transition-colors cursor-pointer text-xs font-bold text-foreground"
          >
            <svg class="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.98.6-2.62 1.35-.57.65-1.06 1.72-.93 2.74 1 .08 2-.5 2.62-1.24" />
            </svg>
            <span>App Store</span>
          </a>

          <a
            href="#"
            class="flex items-center justify-center gap-2 bg-surface-2 hover:bg-surface-3 border border-border p-3 rounded-xl transition-colors cursor-pointer text-xs font-bold text-foreground"
          >
            <svg class="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
              <path d="M3 20.5v-17c0-.83.67-1.5 1.5-1.5.35 0 .68.12.94.34l12.83 8.5c.67.44.86 1.34.42 2.01-.11.17-.26.31-.42.41L5.44 21.76c-.26.17-.57.24-.88.24-.83 0-1.5-.67-1.5-1.5z" />
            </svg>
            <span>Google Play</span>
          </a>
        </div>

        {/* SMS Link Form */}
        <form onSubmit={handleSendLink} class="space-y-2">
          <label class="text-[11px] font-semibold text-foreground-muted block">
            Or get an SMS download link sent to your phone:
          </label>
          <div class="flex items-center gap-2">
            <input
              type="tel"
              placeholder="+234 801 234 5678"
              value={phone}
              onInput={(e) => setPhone((e.target as HTMLInputElement).value)}
              class="flex-1 bg-surface-2 border border-border focus:border-primary px-3 py-2 text-xs rounded-xl text-foreground placeholder-foreground-muted outline-none"
            />
            <button
              type="submit"
              class="bg-primary hover:bg-primary-600 active:scale-95 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap"
            >
              Send Link
            </button>
          </div>
          {sent && (
            <div class="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
              <CheckCircle2 class="w-3.5 h-3.5" />
              <span>Link dispatched via SMS! Check your phone.</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
