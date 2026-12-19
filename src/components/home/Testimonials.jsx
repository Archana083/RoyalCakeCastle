import { motion } from 'framer-motion';
import { LuQuote, LuStar, LuArrowUpRight, LuMapPin } from 'react-icons/lu';
import { FaGoogle } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import Button from '../Button';
import { testimonials } from '../../data/testimonials';
import { siteConfig } from '../../config/siteConfig';
import { fadeUp, stagger, viewport } from '../../utils/motion';

function Stars({ rating, className = 'h-4 w-4' }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <LuStar
          key={i}
          aria-hidden="true"
          className={`${className} ${i < Math.round(rating) ? 'fill-gold text-gold' : 'text-gold/30'}`}
        />
      ))}
    </div>
  );
}

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

function GoogleLinks({ light = false }) {
  return (
    <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
      <Button href={siteConfig.google.mapsUrl} external variant={light ? 'gold' : 'primary'}>
        <FaGoogle className="h-4 w-4" aria-hidden="true" />
        Read Our Google Reviews
      </Button>
      <Button href={siteConfig.google.mapsUrl} external variant={light ? 'outline-light' : 'outline'}>
        Leave a Review
        <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  );
}

/** Google reviews — renders real reviews from data/testimonials.js, or a link-out panel when empty. */
export default function Testimonials() {
  const { rating, reviewCount } = siteConfig.google;
  const hasReviews = testimonials.length > 0;

  return (
    <section aria-labelledby="reviews-title" className="section-y relative overflow-hidden bg-blush/50">
      <LuQuote
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-10 h-64 w-64 rotate-180 text-white/70"
      />

      <div className="container-lux relative">
        <SectionHeading
          id="reviews-title"
          eyebrow="Google Reviews"
          title="Sweet Words From Happy Customers"
          subtitle="Real words from the people we bake for — straight from our Google listing."
        />

        {rating && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            className="mx-auto mt-10 flex w-fit items-center gap-4 rounded-full bg-white px-6 py-3 shadow-soft ring-1 ring-gold/20"
          >
            <FaGoogle className="h-5 w-5 text-burgundy" aria-hidden="true" />
            <span className="font-display text-2xl text-burgundy">{rating.toFixed(1)}</span>
            <Stars rating={rating} />
            {reviewCount && <span className="text-sm text-charcoal/60">{reviewCount} reviews</span>}
          </motion.div>
        )}

        {hasReviews ? (
          <>
            <motion.ul
              variants={stagger(0.14)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="mt-14 grid gap-6 sm:mt-16 md:grid-cols-3 lg:gap-8"
            >
              {testimonials.slice(0, 6).map((t, i) => (
                <motion.li key={`${t.name}-${i}`} variants={fadeUp} className={i % 3 === 1 ? 'md:mt-10' : ''}>
                  <figure className="group relative flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-soft ring-1 ring-gold/15 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe sm:p-9">
                    <div className="flex items-center justify-between">
                      <Stars rating={t.rating} />
                      <FaGoogle className="h-5 w-5 text-gold/60" aria-label="Google review" />
                    </div>
                    <blockquote className="mt-6 flex-1 font-display text-lg italic leading-relaxed text-charcoal/80">
                      “{t.text}”
                    </blockquote>
                    <figcaption className="mt-8 flex items-center gap-4 border-t border-dashed border-gold/40 pt-6">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-burgundy font-display text-sm text-gold">
                        {initials(t.name)}
                      </span>
                      <span>
                        <span className="block font-medium text-burgundy">{t.name}</span>
                        {t.date && (
                          <span className="block text-xs uppercase tracking-[0.16em] text-charcoal/50">{t.date}</span>
                        )}
                      </span>
                    </figcaption>
                  </figure>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-14">
              <GoogleLinks />
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.9 }}
            className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-[2.25rem] bg-burgundy px-6 py-14 text-center text-cream shadow-luxe sm:px-14"
          >
            <div aria-hidden="true" className="absolute inset-3 rounded-[1.75rem] border border-gold/30" />
            <div className="relative">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 text-gold">
                <FaGoogle className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="mt-6 flex justify-center">
                <Stars rating={5} className="h-5 w-5" />
              </div>
              <p className="mx-auto mt-6 max-w-xl font-display text-2xl italic leading-snug sm:text-3xl">
                See what our customers are saying about Royal Cake Castle on Google.
              </p>
              <p className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 text-sm text-cream/70">
                <LuMapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                {siteConfig.contact.address.line2}
              </p>
              <div className="mt-9">
                <GoogleLinks light />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
