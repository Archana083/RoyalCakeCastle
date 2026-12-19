import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import Button from '../Button';
import { Crown } from '../ui/Ornaments';
import { whyChooseUs } from '../../data/content';
import { generalOrderLink } from '../../utils/whatsapp';
import { fadeUp, stagger, viewport } from '../../utils/motion';

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-title"
      className="section-y relative overflow-hidden bg-burgundy text-cream"
    >
      {/* decorative background */}
      <Crown
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[26rem] w-[34rem] rotate-12 text-white/[0.025]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />

      <div className="container-lux relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-4">
          <SectionHeading
            id="why-title"
            align="left"
            theme="dark"
            eyebrow="Why Choose Us"
            title={
              <>
                A Royal Standard in <span className="italic text-gold">Every Slice</span>
              </>
            }
            subtitle="We bake for the moments you will remember forever — so we never compromise on taste, freshness or finish."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10"
          >
            <Button href={generalOrderLink()} external variant="gold">
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              Start Your Order
            </Button>
          </motion.div>
        </div>

        <motion.ul
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:col-span-7"
        >
          {whyChooseUs.map(({ icon: Icon, title, text }, i) => (
            <motion.li key={title} variants={fadeUp} className={i % 2 === 1 ? 'sm:mt-10' : 'sm:mb-10'}>
              <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-gold/25 bg-white/[0.04] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 hover:bg-white/[0.07] sm:p-8">
                <span className="absolute right-6 top-5 font-display text-5xl italic text-gold/15 transition-colors duration-500 group-hover:text-gold/35">
                  0{i + 1}
                </span>
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-gold/40 text-gold transition-all duration-500 group-hover:rotate-6 group-hover:bg-gold group-hover:text-burgundy">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-[1.4rem] font-medium leading-snug text-cream">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-cream/70">{text}</p>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100"
                />
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
