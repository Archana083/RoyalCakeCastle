import { Crown } from './ui/Ornaments';

/** Elegant loading state shown while a page's code is being fetched. */
export default function PageLoader() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[70vh] place-items-center">
      <div className="flex flex-col items-center gap-5">
        <span className="relative grid h-20 w-20 place-items-center">
          <span className="absolute inset-0 rounded-full border border-gold/30" />
          <span className="absolute inset-0 rounded-full border-t border-gold motion-safe:animate-spin" />
          <Crown className="h-6 w-8 text-burgundy" />
        </span>
        <p className="text-[11px] uppercase tracking-luxe text-gold-dark">Preparing something sweet…</p>
      </div>
    </div>
  );
}
