import { Link } from 'react-router-dom';
import { Crown } from './ui/Ornaments';

/** Typography-based logo: crowned monogram + serif wordmark. */
export default function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" aria-label="Royal Cake Castle — home" className={`group inline-flex items-center gap-3 ${className}`}>
      <span
        className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors duration-500 sm:h-12 sm:w-12 ${
          light ? 'border-gold/60 bg-burgundy-deep' : 'border-gold/70 bg-burgundy'
        }`}
      >
        <span className="absolute inset-[3px] rounded-full border border-gold/30" aria-hidden="true" />
        <span className="flex flex-col items-center leading-none text-gold">
          <Crown className="h-2.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
          <span className="mt-0.5 font-display text-[13px] font-semibold italic tracking-wide sm:text-sm">RC</span>
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.3rem] font-semibold tracking-tight sm:text-[1.45rem] ${
            light ? 'text-cream' : 'text-burgundy'
          }`}
        >
          Royal Cake
        </span>
        <span
          className={`mt-1 text-[10px] font-medium uppercase tracking-[0.5em] ${light ? 'text-gold' : 'text-gold-dark'}`}
        >
          Castle
        </span>
      </span>
    </Link>
  );
}
