import { motion } from 'framer-motion';
import { LuPhone, LuMail, LuMapPin, LuClock, LuArrowUpRight, LuNavigation } from 'react-icons/lu';
import { FaWhatsapp, FaGoogle } from 'react-icons/fa6';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ContactForm from '../components/ContactForm';
import Button from '../components/Button';
import { siteConfig } from '../config/siteConfig';
import { generalOrderLink } from '../utils/whatsapp';
import { ease, fadeUp, stagger, viewport } from '../utils/motion';

const { contact, google } = siteConfig;

const channels = [
  { icon: LuPhone, label: 'Call Us', value: contact.phoneDisplay, href: `tel:${contact.phoneHref}`, cta: 'Call now' },
  { icon: FaWhatsapp, label: 'WhatsApp', value: contact.whatsappDisplay, href: generalOrderLink(), external: true, cta: 'Start chat' },
  { icon: LuMail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, cta: 'Write to us' },
  { icon: LuMapPin, label: 'Visit Us', value: contact.address.line2, href: google.directionsUrl, external: true, cta: 'Get directions' },
];

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Royal Cake Castle in Virar — call, WhatsApp or email us, find our opening hours and get directions to our cake boutique."
        image="1586985289688-ca3cf47d3e6e"
      />
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's Plan Something Sweet"
        subtitle="Call, message or visit — tell us about your celebration and we will help you find, or design, the perfect cake."
        image="1586985289688-ca3cf47d3e6e"
        crumbLabel="Contact Us"
      />

      {/* ── Quick channels ──────────────────────────── */}
      <section aria-label="Ways to contact us" className="relative -mt-10 sm:-mt-12">
        <motion.ul
          variants={stagger(0.08, 0.2)}
          initial="hidden"
          animate="show"
          className="container-lux grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {channels.map(({ icon: Icon, label, value, href, external, cta }) => (
            <motion.li key={label} variants={fadeUp}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full flex-col rounded-[1.75rem] bg-white p-6 shadow-soft ring-1 ring-gold/20 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-blush text-burgundy transition-colors duration-300 group-hover:bg-burgundy group-hover:text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-dark">{label}</span>
                <span className="mt-1 flex-1 break-words font-display text-lg text-burgundy">{value}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-charcoal/60 transition-colors group-hover:text-burgundy">
                  {cta}
                  <LuArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </section>

      {/* ── Form + hours ────────────────────────────── */}
      <section aria-label="Send us a message" className="section-y !pt-16 sm:!pt-20">
        <div className="container-lux grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>

          <motion.aside
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <motion.div variants={fadeUp} className="rounded-[2rem] bg-burgundy p-8 text-cream shadow-luxe sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
                <LuClock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl font-medium">Opening Hours</h2>
              <dl className="mt-6 divide-y divide-gold/20">
                {contact.hours.map((h) => (
                  <div key={h.days} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3.5 text-[15px]">
                    <dt className="text-cream/70">{h.days}</dt>
                    <dd className="font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-sm leading-relaxed text-cream/60">
                For custom and wedding cakes, please reach out a few days in advance so we can plan your design.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-[2rem] border border-gold/30 bg-white p-8 shadow-soft sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-blush text-burgundy">
                <FaGoogle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-medium text-burgundy">Find Us on Google</h2>
              <p className="mt-3 leading-relaxed text-charcoal/70">
                See our photos, read customer reviews and get live directions on our Google listing.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button href={google.mapsUrl} external size="sm" className="h-11">
                  View Google Listing
                </Button>
                <Button href={google.directionsUrl} external variant="outline" size="sm" className="h-11">
                  <LuNavigation className="h-4 w-4" aria-hidden="true" />
                  Directions
                </Button>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      {/* ── Map ─────────────────────────────────────── */}
      <section aria-label="Map" className="pb-20 sm:pb-24">
        <div className="container-lux">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.9, ease }}
            className="relative overflow-hidden rounded-[2.25rem] border border-gold/30 bg-blush shadow-soft"
          >
            <iframe
              title={`Map showing the location of ${siteConfig.name}`}
              src={google.embedUrl}
              className="block h-[22rem] w-full grayscale-[25%] sm:h-[28rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-6 sm:left-6">
              <div className="pointer-events-auto rounded-2xl bg-cream/95 p-5 shadow-luxe ring-1 ring-gold/30 backdrop-blur sm:max-w-xs sm:p-6">
                <p className="font-display text-xl text-burgundy">{siteConfig.name}</p>
                <address className="mt-1 text-sm not-italic leading-relaxed text-charcoal/70">
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                </address>
                <a
                  href={google.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-burgundy underline decoration-gold underline-offset-4 transition hover:text-gold-dark"
                >
                  <LuMapPin className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
