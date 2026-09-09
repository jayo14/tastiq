export function AmbientGlow({
  className = '',
  position = 'top-right',
}: {
  className?: string;
  position?: 'top-right' | 'top-left' | 'center' | 'bottom-right' | 'bottom-left';
}) {
  const positionClasses = {
    'top-right': '-top-20 -right-20',
    'top-left': '-top-20 -left-20',
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'bottom-right': '-bottom-20 -right-20',
    'bottom-left': '-bottom-20 -left-20',
  };

  return (
    <div
      class={`pointer-events-none absolute h-96 w-96 rounded-full bg-primary/15 blur-3xl ${positionClasses[position]} ${className}`}
      aria-hidden="true"
    />
  );
}

export function GradientOrb({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClasses = {
    sm: 'h-32 w-32',
    md: 'h-64 w-64',
    lg: 'h-96 w-96',
  };

  return (
    <div
      class={`pointer-events-none absolute rounded-full border border-primary/20 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-xl ${sizeClasses[size]} ${className}`}
      aria-hidden="true"
    />
  );
}

export function DotPattern({
  className = '',
  opacity = 'opacity-20',
}: {
  className?: string;
  opacity?: string;
}) {
  return (
    <div
      class={`pointer-events-none absolute inset-0 bg-[radial-gradient(#f36a16_1px,transparent_1px)] [background-size:24px_24px] ${opacity} ${className}`}
      aria-hidden="true"
    />
  );
}

export function OrangeHalo({ className = '' }: { className?: string }) {
  return (
    <div
      class={`pointer-events-none absolute h-64 w-64 rounded-full border border-primary/30 bg-primary/5 p-4 animate-pulse-subtle ${className}`}
      aria-hidden="true"
    >
      <div class="h-full w-full rounded-full border border-primary/20" />
    </div>
  );
}
