import { motion } from 'framer-motion';
import { highlights } from '../../data/content';
import { fadeUp, stagger, viewport } from '../../utils/motion';

export default function Features() {
  return (
    <section aria-label="Why our cakes are special" className="relative border-y border-gold/25 bg-white">
      <motion.ul
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="container-lux grid grid-cols-1 divide-y divide-gold/20 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        {highlights.map(({ icon: Icon, title, text }) => (
          <motion.li
            key={title}
            variants={fadeUp}
            className="group flex items-start gap-5 px-2 py-8 sm:px-6 sm:py-10 lg:flex-col lg:items-center lg:gap-4 lg:px-8 lg:text-center"
          >
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gold/60 text-burgundy transition-all duration-500 group-hover:-translate-y-1 group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-gold">
              <span
                aria-hidden="true"
                className="absolute -inset-1.5 rounded-full border border-dashed border-gold/30 transition-transform duration-[1.5s] group-hover:rotate-90"
              />
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-medium text-burgundy">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">{text}</p>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
