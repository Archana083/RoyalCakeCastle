import { useId } from 'react';

/** Custom crown mark used in the logo and decorative details. */
export function Crown({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 32 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3 8.5l6.5 5.5L16 4l6.5 10L29 8.5 26.2 20H5.8L3 8.5z" fill="currentColor" />
      <circle cx="3" cy="7.5" r="2" fill="currentColor" />
      <circle cx="16" cy="3" r="2" fill="currentColor" />
      <circle cx="29" cy="7.5" r="2" fill="currentColor" />
      <rect x="6" y="21" width="20" height="2.2" rx="1.1" fill="currentColor" />
    </svg>
  );
}

/** Four-point sparkle. */
export function Sparkle({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...props}>
      <path
        d="M12 0C12.6 6.4 17.6 11.4 24 12c-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Line — diamond — line divider. */
export function Divider({ className = '', light = false }) {
  const line = light ? 'bg-gold/60' : 'bg-gold';
  return (
    <div aria-hidden="true" className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-12 ${line}`} />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className={`h-px w-12 ${line}`} />
    </div>
  );
}

/** Circular rotating text badge (rotation respects reduced-motion). */
export function CircleBadge({ text, className = '', children }) {
  const pathId = useId();
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full motion-safe:animate-spin-slow"
      >
        <defs>
          <path id={pathId} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-current font-sans text-[9.5px] font-medium uppercase" letterSpacing="3.4">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}
