import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuArrowUpRight } from 'react-icons/lu';
import SectionHeading from '../ui/SectionHeading';
import Img from '../ui/Img';
import { products, categoryLabel } from '../../data/products';
import { formatPrice } from '../../utils/images';
import { fadeUp, stagger } from '../../utils/motion';

const featured = products.filter((p) => p.featured).slice(0, 5);

/** Editorial mosaic of signature cakes — one hero tile and four supporting tiles. */
export default function FeaturedCakes() {
  return (
    <section aria-labelledby="featured-title" className="section-y relative">
      <div className="container-lux">
        <SectionHeading
          id="featured-title"
          eyebrow="Signature Creations"
          title="Discover Our Royal Collection"
          subtitle="Beautifully crafted cakes for your sweetest celebrations."
        />

        <motion.ul
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-6"
        >
          {featured.map((p, i) => {
            const hero = i === 0;
            return (
              <motion.li
                key={p.slug}
                variants={fadeUp}
                className={hero ? 'sm:col-span-2 lg:row-span-2' : ''}
              >
                <Link
                  to={`/cakes/${p.slug}`}
                  className={`group relative block h-full overflow-hidden rounded-[2rem] bg-blush shadow-soft ${
                    hero ? 'aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[640px]' : 'aspect-[4/5] lg:aspect-auto lg:min-h-[308px]'
                  }`}
                >
                  <Img
                    id={p.images[0].id}
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    ratio={hero ? 1.1 : 1}
                    widths={hero ? [600, 900, 1200] : [400, 600, 800]}
                    sizes={hero ? '(min-width: 1024px) 620px, 92vw' : '(min-width: 1024px) 300px, (min-width: 640px) 45vw, 92vw'}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/30 via-40% to-transparent to-70%"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-3 rounded-[1.5rem] border border-gold/0 transition-colors duration-700 group-hover:border-gold/60"
                  />
                  <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-burgundy transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold">
                    <LuArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className={`absolute inset-x-0 bottom-0 flex flex-col text-cream ${hero ? 'p-8 sm:p-10' : 'p-6'}`}>
                    <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-gold">
                      {categoryLabel(p.category)}
                    </span>
                    <span className={`mt-2 font-display font-medium leading-tight ${hero ? 'text-3xl sm:text-[2.6rem]' : 'text-2xl'}`}>
                      {p.name}
                    </span>
                    {hero && <span className="mt-3 max-w-md text-[15px] leading-relaxed text-cream/80">{p.short}</span>}
                    <span className="mt-3 text-sm text-cream/75">From {formatPrice(p.sizes[0].price)}</span>
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
