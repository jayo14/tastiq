export function TastiqMark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-base rounded-xl',
    md: 'h-10 w-10 text-lg rounded-2xl',
    lg: 'h-14 w-14 text-2xl rounded-2xl',
    xl: 'h-16 w-16 text-3xl rounded-3xl',
  };

  return (
    <div
      class={`inline-flex items-center justify-center font-extrabold bg-primary text-background shadow-glow select-none transition-transform duration-300 hover:scale-105 ${sizeClasses[size]}`}
    >
      <span class="font-black tracking-tighter">T</span>
    </div>
  );
}

export function TastiqLogo({
  size = 'md',
  showTagline = false,
}: {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}) {
  const textClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };

  return (
    <div class="inline-flex items-center gap-2.5">
      <TastiqMark size={size} />
      <div class="flex flex-col">
        <span class={`font-extrabold tracking-tight text-foreground ${textClasses[size]}`}>
          Tastiq
        </span>
        {showTagline && (
          <span class="text-xs text-foreground-muted tracking-normal -mt-0.5">
            Food that feels like you.
          </span>
        )}
      </div>
    </div>
  );
}
