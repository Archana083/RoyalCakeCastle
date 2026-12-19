import { motion } from 'framer-motion';
import { LuArrowRight, LuHeart } from 'react-icons/lu';
import Img from '../ui/Img';
import Button from '../Button';
import { Divider, Sparkle } from '../ui/Ornaments';
import { ease, fadeUp, stagger, viewport } from '../../utils/motion';

const pillars = [
  { value: 'Passion', label: 'for baking' },
  { value: 'Detail', label: 'in every finish' },
  { value: 'Love', label: 'in every layer' },
];

export default function AboutPreview() {
  return (
    <section aria-labelledby="about-preview-title" className="section-y relative overflow-hidden bg-blush/50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-white/60 blur-3xl"
      />

      <div className="container-lux relative grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: 1.1, ease }}
          className="relative mx-auto w-full max-w-lg pb-12 pr-8 sm:pb-16 sm:pr-16 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 h-28 w-28 border-l border-t border-gold sm:-left-6 sm:-top-6"
          />
          <div className="relative overflow-hidden rounded-[2rem] bg-blush shadow-luxe">
            <Img
              id="1586985289688-ca3cf47d3e6e"
              alt="Pastry chef piping chocolate and vanilla cream rosettes onto a cake"
              ratio={1.2}
              widths={[480, 720, 960]}
              sizes="(min-width: 1024px) 520px, 90vw"
              className="aspect-[5/6] w-full object-cover duration-700"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[46%] overflow-hidden rounded-[1.6rem] border-[6px] border-cream bg-blush shadow-luxe sm:border-8">
            <Img
              id="1559620192-032c4bc4674e"
              alt="Cream cake topped with fresh blackberries and lilac flowers on a cake stand"
              ratio={1}
              widths={[320, 480]}
              sizes="(min-width: 1024px) 240px, 45vw"
              className="aspect-square w-full object-cover duration-700"
            />
          </div>
          <div className="absolute -left-2 bottom-[22%] flex items-center gap-3 rounded-2xl bg-burgundy px-5 py-4 text-cream shadow-luxe sm:-left-8">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 text-gold">
              <LuHeart className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-base italic leading-tight">
              Made from scratch,
              <br />
              every single time
            </span>
          </div>
        </motion.div>

        <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.p variants={fadeUp} className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            About Us
          </motion.p>
          <motion.h2
            id="about-preview-title"
            variants={fadeUp}
            className="mt-5 text-[2.1rem] font-medium leading-[1.12] text-burgundy sm:text-5xl lg:text-[3.3rem]"
          >
            The Art of Baking, <span className="italic text-gold-dark">The Heart</span> of Celebration.
          </motion.h2>
          <motion.div variants={fadeUp}>
            <Divider className="mt-6" />
          </motion.div>
          <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            At Royal Cake Castle, we believe every celebration deserves something extraordinary. Our passion for baking,
            attention to detail and love for creating beautiful cakes come together to make your special moments even
            sweeter.
          </motion.p>

          <motion.dl variants={fadeUp} className="mt-9 grid grid-cols-3 gap-3 sm:gap-5">
            {pillars.map((p) => (
              <div key={p.value} className="rounded-2xl border border-gold/30 bg-white/60 px-3 py-4 text-center sm:px-4">
                <dt className="sr-only">{p.label}</dt>
                <dd className="font-display text-xl italic text-burgundy sm:text-2xl">{p.value}</dd>
                <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-charcoal/55 sm:text-xs">{p.label}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-5">
            <Button to="/about">
              Discover Our Story
              <LuArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </Button>
            <Sparkle className="h-5 w-5 text-gold" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
