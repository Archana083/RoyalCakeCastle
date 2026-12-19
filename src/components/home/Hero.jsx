import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Button from '../Button';
import Img from '../ui/Img';
import { Crown, Sparkle, CircleBadge } from '../ui/Ornaments';
import { products } from '../../data/products';
import { generalOrderLink } from '../../utils/whatsapp';
import { formatPrice } from '../../utils/images';
import { ease, fadeUp, stagger } from '../../utils/motion';

const HERO_IMAGE = {
  id: '1535254973040-607b474cb50d',
  alt: 'Elegant three-tier white celebration cake decorated with fresh pink and ivory roses',
};
const featured = products[0];
const assurances = ['Made to order', 'Custom designs', 'Finest ingredients'];

function Floating({ className, delay = 0, distance = 10, duration = 6, children }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      animate={{ y: [0, -distance, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* layered background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blush/80 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute inset-y-0 left-[58%] hidden w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent lg:block" />
      </div>

      <div className="container-lux relative grid items-center gap-14 pb-20 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-10">
        {/* ── Copy ───────────────────────────── */}
        <motion.div
          className="text-center lg:col-span-6 lg:text-left"
          variants={stagger(0.13, 0.1)}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={fadeUp} className="eyebrow">
            <Crown className="h-3 w-4 text-gold" />
            Luxury Cake Boutique
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="mt-6 text-[2.75rem] font-medium leading-[1.04] tracking-tight text-burgundy sm:text-6xl xl:text-[5.1rem]"
          >
            Every Celebration Deserves a{' '}
            <span className="relative inline-block whitespace-nowrap italic text-gold-dark">
              Royal Touch
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-gold/70"
              >
                <motion.path
                  d="M2 9C60 3 140 2 298 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, delay: 0.9, ease }}
                />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-charcoal/70 sm:text-lg lg:mx-0"
          >
            Discover handcrafted cakes made with love, passion and the finest ingredients. From timeless classics to
            extraordinary creations, make every moment unforgettable with Royal Cake Castle.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <Button to="/cakes" size="lg">
              Explore Our Cakes
              <LuArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Button>
            <Button href={generalOrderLink()} external variant="outline" size="lg">
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              Order Your Cake
            </Button>
          </motion.div>

          <motion.ul
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-charcoal/60 lg:justify-start"
          >
            {assurances.map((item, i) => (
              <li key={item} className="flex items-center gap-5">
                {i > 0 && <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />}
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ── Visual ─────────────────────────── */}
        <div className="relative mx-auto w-full max-w-[25rem] sm:max-w-[28rem] lg:col-span-6 lg:max-w-[30rem] lg:justify-self-end xl:mr-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease }}
            className="relative"
          >
            {/* offset gold arch frame */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full rounded-b-[2rem] border border-gold/70 sm:translate-x-5 sm:translate-y-5"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-blush shadow-luxe">
              <motion.div
                className="h-full w-full"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, delay: 0.25, ease }}
              >
                <Img
                  id={HERO_IMAGE.id}
                  alt={HERO_IMAGE.alt}
                  ratio={1.25}
                  widths={[480, 720, 960, 1200]}
                  sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 90vw"
                  priority
                  quality={80}
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-t-full rounded-b-[2rem] ring-1 ring-inset ring-white/30"
              />
            </div>
          </motion.div>

          {/* rotating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="absolute -right-2 top-[8%] sm:-right-10"
          >
            <CircleBadge
              text="Handcrafted • Made to Order • Royal Cake Castle •"
              className="h-24 w-24 rounded-full bg-burgundy text-gold shadow-luxe sm:h-28 sm:w-28"
            >
              <Crown className="h-5 w-7 text-gold" />
            </CircleBadge>
          </motion.div>

          {/* featured product card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
            className="absolute -left-3 bottom-[9%] sm:-left-14"
          >
            <Link
              to={`/cakes/${featured.slug}`}
              className="group flex items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-5 shadow-luxe ring-1 ring-gold/25 backdrop-blur transition duration-500 hover:-translate-y-1"
            >
              <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl sm:h-16 sm:w-16">
                <Img
                  id={featured.images[0].id}
                  alt=""
                  ratio={1}
                  widths={[128, 192]}
                  sizes="64px"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </span>
              <span className="text-left">
                <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold-dark">
                  Signature
                </span>
                <span className="block font-display text-[15px] leading-tight text-burgundy sm:text-base">
                  {featured.name}
                </span>
                <span className="mt-0.5 block text-xs text-charcoal/60">
                  From {formatPrice(featured.sizes[0].price)}
                </span>
              </span>
            </Link>
          </motion.div>

          {/* floating decorative sparkles */}
          <Floating className="-left-6 top-[18%] text-gold" duration={7}>
            <Sparkle className="h-6 w-6" />
          </Floating>
          <Floating className="right-[12%] -bottom-6 text-gold/80" delay={1.2} duration={8}>
            <Sparkle className="h-4 w-4" />
          </Floating>
          <Floating className="-right-4 top-[52%] text-burgundy/30" delay={0.6} distance={14} duration={9}>
            <Sparkle className="h-3 w-3" />
          </Floating>
        </div>
      </div>
    </section>
  );
}
