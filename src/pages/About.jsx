import { motion } from 'framer-motion';
import { LuCheck, LuArrowRight, LuQuote } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import Img from '../components/ui/Img';
import Button from '../components/Button';
import SectionHeading from '../components/ui/SectionHeading';
import { Crown, Divider } from '../components/ui/Ornaments';
import { story, philosophy, qualityPoints, values } from '../data/content';
import { generalOrderLink } from '../utils/whatsapp';
import { ease, fadeUp, stagger, viewport } from '../utils/motion';

const editorial = [
  { id: '1535254973040-607b474cb50d', alt: 'Three-tier wedding cake decorated with roses', className: '' },
  { id: '1611293388250-580b08c4a145', alt: 'Strawberry cream cake with fresh strawberries', className: 'lg:mt-10' },
  { id: '1602351447937-745cb720612f', alt: 'Chocolate mousse cake with glossy drip', className: 'lg:mt-4' },
  { id: '1559620192-032c4bc4674e', alt: 'Cream cake topped with blackberries and flowers', className: 'lg:mt-14' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Discover the story behind Royal Cake Castle — our baking philosophy, commitment to quality and freshness, and the values that go into every handcrafted cake."
        image="1586985289688-ca3cf47d3e6e"
      />
      <PageHeader
        eyebrow="Our Story"
        title="Baked With Heart, Finished With Grace"
        subtitle="A boutique bakery devoted to one idea — that every celebration deserves a cake worthy of the moment."
        image="1586985289688-ca3cf47d3e6e"
        crumbLabel="About Us"
      />

      {/* ── Brand introduction ─────────────────── */}
      <section aria-labelledby="intro-title" className="section-y">
        <div className="container-lux grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:col-span-5"
          >
            <motion.p variants={fadeUp} className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Welcome to the Castle
            </motion.p>
            <motion.h2
              id="intro-title"
              variants={fadeUp}
              className="mt-5 text-4xl font-medium leading-[1.1] text-burgundy sm:text-5xl"
            >
              Where every cake is treated like a <span className="italic text-gold-dark">royal</span> commission.
            </motion.h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-7 lg:pt-12"
          >
            <p className="font-display text-2xl leading-relaxed text-charcoal/80 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-burgundy sm:text-[1.7rem]">
              Royal Cake Castle is a celebration cake boutique for people who believe the cake is more than the final
              course — it is the moment everyone gathers around.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
              We create cakes that look extraordinary and taste even better: classic flavours made properly, designer
              cakes made personal, and tiered centrepieces made to be remembered. Whatever you are celebrating, we are
              here to make it sweeter.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Our story ──────────────────────────── */}
      <section aria-labelledby="story-title" className="section-y relative overflow-hidden bg-blush/50">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 1.1, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div aria-hidden="true" className="absolute inset-0 -translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border border-gold/70" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-blush shadow-luxe">
              <Img
                id="1519654793190-2e8a4806f1f2"
                alt="Tiered floral celebration cake"
                ratio={1.25}
                widths={[480, 720, 960]}
                sizes="(min-width: 1024px) 520px, 90vw"
                className="h-full w-full object-cover duration-700"
              />
            </div>
          </motion.div>

          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={viewport}>
            <motion.p variants={fadeUp} className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Our Story
            </motion.p>
            <motion.h2 id="story-title" variants={fadeUp} className="mt-5 text-4xl font-medium leading-tight text-burgundy sm:text-5xl">
              It Always Begins With a Conversation
            </motion.h2>
            <motion.div variants={fadeUp}>
              <Divider className="mt-6" />
            </motion.div>
            {story.map((para) => (
              <motion.p key={para.slice(0, 24)} variants={fadeUp} className="mt-6 text-lg leading-relaxed text-charcoal/75">
                {para}
              </motion.p>
            ))}
            <motion.figure variants={fadeUp} className="relative mt-10 rounded-[1.75rem] bg-burgundy p-8 text-cream shadow-luxe">
              <LuQuote className="absolute right-6 top-6 h-10 w-10 text-gold/30" aria-hidden="true" />
              <blockquote className="font-display text-2xl italic leading-snug">
                “A cake is not just dessert — it is the centrepiece of a memory.”
              </blockquote>
              <figcaption className="mt-4 text-xs uppercase tracking-[0.24em] text-gold">The Royal Cake Castle Kitchen</figcaption>
            </motion.figure>
          </motion.div>
        </div>
      </section>

      {/* ── Philosophy ─────────────────────────── */}
      <section aria-labelledby="philosophy-title" className="section-y relative overflow-hidden bg-burgundy text-cream">
        <Crown aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-80 w-[28rem] -rotate-12 text-white/[0.03]" />
        <div className="container-lux relative">
          <SectionHeading
            id="philosophy-title"
            theme="dark"
            eyebrow="Our Baking Philosophy"
            title="Three Promises in Every Bake"
            subtitle="Simple principles, followed without compromise — from the first whisk to the final flourish."
          />
          <motion.ol
            variants={stagger(0.14)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-gold/25 bg-gold/25 md:grid-cols-3"
          >
            {philosophy.map((item, i) => (
              <motion.li key={item.title} variants={fadeUp} className="bg-burgundy p-8 sm:p-10">
                <span className="font-display text-6xl italic text-gold/40">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-medium">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/70">{item.text}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ── Quality & freshness ────────────────── */}
      <section aria-labelledby="quality-title" className="section-y">
        <div className="container-lux grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={viewport} className="order-2 lg:order-1">
            <motion.p variants={fadeUp} className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Quality & Freshness
            </motion.p>
            <motion.h2 id="quality-title" variants={fadeUp} className="mt-5 text-4xl font-medium leading-tight text-burgundy sm:text-5xl">
              Fresh is not a feature. <span className="italic text-gold-dark">It is the standard.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-charcoal/70">
              Great cakes cannot be rushed or reheated into being. That is why we bake to order and finish every cake as
              close to your celebration as possible.
            </motion.p>
            <motion.ul variants={stagger(0.08)} className="mt-8 space-y-4">
              {qualityPoints.map((point) => (
                <motion.li key={point} variants={fadeUp} className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-burgundy text-gold">
                    <LuCheck className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-[17px] text-charcoal/80">{point}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 1.1, ease }}
            className="relative order-1 grid grid-cols-2 gap-4 sm:gap-5 lg:order-2"
          >
            <div className="overflow-hidden rounded-[2rem] bg-blush shadow-soft">
              <Img id="1565958011703-44f9829ba187" alt="Fresh layered sponge with cream and raspberries" ratio={1.5} widths={[320, 520]} sizes="(min-width: 1024px) 280px, 45vw" className="aspect-[2/3] w-full object-cover duration-700" />
            </div>
            <div className="mt-12 overflow-hidden rounded-[2rem] bg-blush shadow-soft">
              <Img id="1606890737304-57a1ca8a5b62" alt="Layered chocolate cake with fresh cherries" ratio={1.5} widths={[320, 520]} sizes="(min-width: 1024px) 280px, 45vw" className="aspect-[2/3] w-full object-cover duration-700" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Values ─────────────────────────────── */}
      <section aria-labelledby="values-title" className="section-y bg-cream-dark/60">
        <div className="container-lux">
          <SectionHeading id="values-title" eyebrow="Our Values" title="What We Stand For" />
          <motion.ul
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map(({ icon: Icon, title, text }) => (
              <motion.li key={title} variants={fadeUp}>
                <div className="group h-full rounded-[2rem] border border-gold/25 bg-white p-8 text-center shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-luxe">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 text-burgundy transition-colors duration-500 group-hover:bg-burgundy group-hover:text-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-medium text-burgundy">{title}</h3>
                  <p className="mt-3 leading-relaxed text-charcoal/65">{text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ── Editorial strip + CTA ──────────────── */}
      <section aria-labelledby="about-cta-title" className="section-y overflow-hidden">
        <div className="container-lux">
          <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {editorial.map((img, i) => (
              <motion.li
                key={img.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: i * 0.1, ease }}
                className={`overflow-hidden rounded-[1.75rem] bg-blush shadow-soft ${img.className}`}
              >
                <Img id={img.id} alt={img.alt} ratio={1.3} widths={[320, 520]} sizes="(min-width: 1024px) 300px, 45vw" className="aspect-[10/13] w-full object-cover transition-transform duration-[1.4s] hover:scale-105" />
              </motion.li>
            ))}
          </ul>

          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mx-auto mt-20 max-w-2xl text-center"
          >
            <motion.div variants={fadeUp} className="flex justify-center">
              <Crown className="h-7 w-10 text-gold" />
            </motion.div>
            <motion.h2 id="about-cta-title" variants={fadeUp} className="mt-5 text-4xl font-medium text-burgundy sm:text-5xl">
              Taste the Royal Difference
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-charcoal/70">
              Explore our collection, or tell us about your celebration and let us create something just for you.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/cakes" size="lg">
                Explore Our Cakes
                <LuArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
              <Button href={generalOrderLink()} external variant="outline" size="lg">
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Talk to Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
