import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Button from './Button';
import Img from './ui/Img';
import { Crown, Sparkle, Divider } from './ui/Ornaments';
import { generalOrderLink } from '../utils/whatsapp';
import { ease, fadeUp, stagger, viewport } from '../utils/motion';

export default function CTASection() {
  return (
    <section aria-labelledby="cta-title" className="relative py-20 sm:py-24">
      <div className="container-lux">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 1, ease }}
          className="relative isolate overflow-hidden rounded-[2.5rem] bg-burgundy px-6 py-20 text-center shadow-luxe sm:px-12 sm:py-24 lg:py-28"
        >
          {/* textured background photo, tinted into the brand colour */}
          <Img
            id="1578985545062-69928b1d9587"
            alt=""
            ratio={0.5}
            widths={[640, 1280]}
            sizes="100vw"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity"
          />
          <div aria-hidden="true" className="absolute inset-3 -z-10 rounded-[2rem] border border-gold/35 sm:inset-5" />
          <div
            aria-hidden="true"
            className="absolute inset-5 -z-10 rounded-[1.75rem] border border-gold/15 sm:inset-7"
          />
          <Sparkle className="absolute left-[10%] top-[18%] h-5 w-5 text-gold/70" />
          <Sparkle className="absolute bottom-[20%] right-[12%] h-4 w-4 text-gold/60" />
          <Sparkle className="absolute right-[22%] top-[14%] hidden h-2.5 w-2.5 text-gold/50 sm:block" />

          <motion.div
            variants={stagger(0.12, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mx-auto max-w-2xl"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <Crown className="h-8 w-11 text-gold" />
            </motion.div>
            <motion.h2
              id="cta-title"
              variants={fadeUp}
              className="mt-6 text-[2.2rem] font-medium leading-[1.1] text-cream sm:text-5xl lg:text-6xl"
            >
              Let&rsquo;s Make Your Celebration <span className="italic text-gold">Sweeter!</span>
            </motion.h2>
            <motion.div variants={fadeUp}>
              <Divider light className="mt-7 justify-center" />
            </motion.div>
            <motion.p variants={fadeUp} className="mt-7 text-base leading-relaxed text-cream/75 sm:text-lg">
              Have a special cake in mind? Let&rsquo;s bring your sweetest ideas to life.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
            >
              <Button href={generalOrderLink()} external variant="gold" size="lg">
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Order Your Cake
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Contact Us
                <LuArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
