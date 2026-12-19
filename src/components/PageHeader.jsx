import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuChevronRight } from 'react-icons/lu';
import Img from './ui/Img';
import { Divider, Sparkle } from './ui/Ornaments';
import { ease, fadeUp, stagger } from '../utils/motion';

/**
 * Inner-page banner: breadcrumbs, eyebrow, serif title and subtitle over a
 * softly tinted photograph.
 * `crumbs` — [{ label, to }] (the current page is added automatically from `title`).
 */
export default function PageHeader({ eyebrow, title, subtitle, image, imageAlt = '', crumbs = [], crumbLabel }) {
  const trail = [{ label: 'Home', to: '/' }, ...crumbs, { label: crumbLabel ?? title }];

  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-burgundy text-cream">
      {image && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease }}
        >
          <Img
            id={image}
            alt={imageAlt}
            ratio={0.45}
            widths={[768, 1280, 1920]}
            sizes="100vw"
            priority
            className="h-full w-full object-cover opacity-30 mix-blend-luminosity"
          />
        </motion.div>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-burgundy/40 via-burgundy/70 to-burgundy" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <Sparkle className="absolute left-[8%] top-[30%] hidden h-5 w-5 text-gold/60 sm:block" />
      <Sparkle className="absolute bottom-[22%] right-[10%] hidden h-4 w-4 text-gold/50 sm:block" />

      <motion.div
        variants={stagger(0.1, 0.1)}
        initial="hidden"
        animate="show"
        className="container-lux flex flex-col items-center py-20 text-center sm:py-24 lg:py-28"
      >
        <motion.nav variants={fadeUp} aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-cream/60">
            {trail.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <LuChevronRight className="h-3 w-3 text-gold/70" aria-hidden="true" />}
                {c.to ? (
                  <Link to={c.to} className="transition hover:text-gold">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-cream/90">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        {eyebrow && (
          <motion.p variants={fadeUp} className="eyebrow mt-8 !text-gold">
            <span className="eyebrow-line" aria-hidden="true" />
            {eyebrow}
            <span className="eyebrow-line" aria-hidden="true" />
          </motion.p>
        )}
        <motion.h1
          id="page-title"
          variants={fadeUp}
          className="mt-5 max-w-3xl text-[2.6rem] font-medium leading-[1.06] sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        <motion.div variants={fadeUp}>
          <Divider light className="mt-7 justify-center" />
        </motion.div>
        {subtitle && (
          <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg">
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
