import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import { Divider } from './Ornaments';

/** Consistent editorial section header: eyebrow, serif title, ornament, subtitle. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  id,
  className = '',
}) {
  const centered = align === 'center';
  const dark = theme === 'dark';

  return (
    <motion.header
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <motion.p variants={fadeUp} className={`eyebrow ${dark ? '!text-gold' : ''}`}>
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
          {centered && <span className="eyebrow-line" aria-hidden="true" />}
        </motion.p>
      )}
      <motion.h2
        id={id}
        variants={fadeUp}
        className={`mt-5 text-[2.1rem] font-medium leading-[1.12] sm:text-5xl lg:text-[3.4rem] ${
          dark ? 'text-cream' : 'text-burgundy'
        }`}
      >
        {title}
      </motion.h2>
      <motion.div variants={fadeUp}>
        <Divider light={dark} className={`mt-6 ${centered ? 'justify-center' : ''}`} />
      </motion.div>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? 'text-cream/75' : 'text-charcoal/70'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.header>
  );
}
