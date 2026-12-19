import { Link } from 'react-router-dom';

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60';

const variants = {
  primary:
    'bg-burgundy text-cream shadow-[0_14px_30px_-14px_rgba(74,20,40,0.7)] hover:-translate-y-0.5 hover:bg-burgundy-light hover:shadow-[0_20px_40px_-16px_rgba(74,20,40,0.75)]',
  gold: 'bg-gold text-burgundy-deep shadow-gold hover:-translate-y-0.5 hover:bg-gold-light',
  outline:
    'border border-burgundy/25 bg-transparent text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-cream',
  'outline-light':
    'border border-cream/40 bg-transparent text-cream hover:border-cream hover:bg-cream hover:text-burgundy',
  ghost: 'text-burgundy hover:bg-burgundy/5',
};

const sizes = {
  sm: 'h-10 px-5 text-[13px]',
  md: 'h-12 px-7 text-sm',
  lg: 'h-14 px-8 text-[15px]',
};

/**
 * Polymorphic button.
 * - `to`   → internal route (React Router <Link>)
 * - `href` → regular link (`external` opens a new tab safely)
 * - neither → <button>
 */
export default function Button({
  to,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {(variant === 'primary' || variant === 'gold') && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/20 transition-[left] duration-700 ease-out group-hover/btn:left-[130%]"
        />
      )}
      <span className="relative inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
