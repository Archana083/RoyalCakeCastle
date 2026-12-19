import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LuCheck, LuArrowUpRight } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Img from '../components/ui/Img';
import Button from '../components/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { Divider } from '../components/ui/Ornaments';
import { occasions } from '../data/occasions';
import { orderSteps } from '../data/content';
import { getProduct } from '../data/products';
import { occasionOrderLink, generalOrderLink } from '../utils/whatsapp';
import { ease, fadeUp, stagger, viewport } from '../utils/motion';

export default function Occasions() {
  return (
    <>
      <Seo
        title="Occasions"
        description="Cakes for every occasion — birthdays, weddings, anniversaries, engagements, baby showers and corporate celebrations. Enquire with Royal Cake Castle on WhatsApp."
        image="1519654793190-2e8a4806f1f2"
      />
      <PageHeader
        eyebrow="Celebrations"
        title="A Cake for Every Chapter"
        subtitle="Tell us what you are celebrating — we will design a cake that fits the moment, the guests and the mood."
        image="1519654793190-2e8a4806f1f2"
        crumbLabel="Occasions"
      />

      {/* ── Occasion index cards ───────────────── */}
      <section aria-label="Choose an occasion" className="relative -mt-10 sm:-mt-12">
        <motion.ul
          variants={stagger(0.07, 0.2)}
          initial="hidden"
          animate="show"
          className="container-lux grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {occasions.map((o) => (
            <motion.li key={o.id} variants={fadeUp}>
              <a
                href={`#${o.id}`}
                className="group block overflow-hidden rounded-[1.5rem] bg-white p-2 shadow-soft ring-1 ring-gold/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe"
              >
                <span className="block overflow-hidden rounded-[1.1rem] bg-blush">
                  <Img
                    id={o.image}
                    alt=""
                    ratio={0.8}
                    widths={[240, 360]}
                    sizes="(min-width: 1024px) 190px, 45vw"
                    className="aspect-[5/4] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                </span>
                <span className="block px-2 pb-2 pt-3 text-center font-display text-[15px] leading-tight text-burgundy">
                  {o.title}
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* ── Alternating editorial rows ─────────── */}
      <div className="section-y space-y-24 sm:space-y-32">
        {occasions.map((o, i) => {
          const flip = i % 2 === 1;
          const suggested = o.suggested.map(getProduct).filter(Boolean);
          return (
            <section
              key={o.id}
              id={o.id}
              aria-labelledby={`${o.id}-title`}
              className="container-lux grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20"
            >
              <motion.div
                initial={{ opacity: 0, x: flip ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewport}
                transition={{ duration: 1, ease }}
                className={`relative ${flip ? 'lg:order-2' : ''}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 translate-y-4 rounded-[2.25rem] border border-gold/60 ${flip ? '-translate-x-4' : 'translate-x-4'}`}
                />
                <div className="relative overflow-hidden rounded-[2.25rem] bg-blush shadow-luxe">
                  <Img
                    id={o.image}
                    alt={o.alt}
                    ratio={0.9}
                    widths={[480, 720, 960]}
                    sizes="(min-width: 1024px) 580px, 92vw"
                    className="aspect-[10/9] w-full object-cover transition-transform duration-[1.4s] hover:scale-105"
                  />
                  <span className="absolute left-6 top-6 rounded-full bg-cream/90 px-4 py-1.5 font-display text-sm italic text-burgundy backdrop-blur">
                    No. 0{i + 1}
                  </span>
                </div>
              </motion.div>

              <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport}>
                <motion.p variants={fadeUp} className="eyebrow">
                  <span className="eyebrow-line" aria-hidden="true" />
                  {o.tagline}
                </motion.p>
                <motion.h2
                  id={`${o.id}-title`}
                  variants={fadeUp}
                  className="mt-4 text-4xl font-medium leading-tight text-burgundy sm:text-5xl"
                >
                  {o.title}
                </motion.h2>
                <motion.div variants={fadeUp}>
                  <Divider className="mt-6" />
                </motion.div>
                <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-charcoal/70">
                  {o.text}
                </motion.p>
                <motion.ul variants={fadeUp} className="mt-7 space-y-3">
                  {o.offerings.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-charcoal/80">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blush text-gold-dark">
                        <LuCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </motion.ul>

                {suggested.length > 0 && (
                  <motion.div variants={fadeUp} className="mt-8">
                    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal/50">Popular choices</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {suggested.map((p) => (
                        <li key={p.slug}>
                          <Link
                            to={`/cakes/${p.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white px-4 py-2 text-sm text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-cream"
                          >
                            {p.name}
                            <LuArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                <motion.div variants={fadeUp} className="mt-9">
                  <Button href={occasionOrderLink(o.message)} external size="lg">
                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    Enquire for {o.title.split(' ')[0]}
                  </Button>
                </motion.div>
              </motion.div>
            </section>
          );
        })}
      </div>

      {/* ── How it works ───────────────────────── */}
      <section aria-labelledby="process-title" className="section-y relative overflow-hidden bg-burgundy text-cream">
        <div className="container-lux">
          <SectionHeading
            id="process-title"
            theme="dark"
            eyebrow="Custom Orders"
            title="How Your Celebration Cake Comes to Life"
            subtitle="Ordering a custom cake is simple — it all happens in one easy WhatsApp conversation."
          />
          <motion.ol
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block"
            />
            {orderSteps.map(({ icon: Icon, title, text }, i) => (
              <motion.li key={title} variants={fadeUp} className="relative text-center">
                <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 bg-burgundy text-gold">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-gold font-display text-sm text-burgundy-deep">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-xl font-medium">{title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-[15px] leading-relaxed text-cream/70">{text}</p>
              </motion.li>
            ))}
          </motion.ol>
          <div className="mt-16 flex justify-center">
            <Button href={generalOrderLink()} external variant="gold" size="lg">
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              Start Your Enquiry
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
