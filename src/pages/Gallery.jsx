import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa6';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import MasonryGallery from '../components/MasonryGallery';
import Button from '../components/Button';
import { Crown } from '../components/ui/Ornaments';
import { gallery, galleryCategories } from '../data/gallery';
import { siteConfig } from '../config/siteConfig';
import { whatsappLink } from '../utils/whatsapp';
import { ease } from '../utils/motion';

const tabs = [{ id: 'all', label: 'All Creations' }, ...galleryCategories];

export default function Gallery() {
  const [active, setActive] = useState('all');
  const items = useMemo(() => (active === 'all' ? gallery : gallery.filter((g) => g.category === active)), [active]);
  const count = (id) => (id === 'all' ? gallery.length : gallery.filter((g) => g.category === id).length);
  const instagram = siteConfig.social.find((s) => s.name === 'Instagram');

  return (
    <>
      <Seo
        title="Gallery"
        description="Browse the Royal Cake Castle gallery — birthday cakes, wedding cakes, designer cakes and celebration cakes, handcrafted with love."
        image="1535254973040-607b474cb50d"
      />
      <PageHeader
        eyebrow="Our Gallery"
        title="A Gallery of Sweet Moments"
        subtitle="Birthdays, weddings and everything in between — explore the styles we love to create, and find inspiration for your own celebration."
        image="1627834377411-8da5f4f09de8"
      />

      <section aria-label="Cake gallery" className="section-y relative">
        <div className="container-lux">
          <div role="tablist" aria-label="Filter gallery" className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {tabs.map((t) => {
              const selected = active === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(t.id)}
                  className={`relative h-11 rounded-full px-5 text-sm font-medium transition-colors duration-300 sm:px-6 ${
                    selected ? 'text-cream' : 'text-burgundy hover:text-gold-dark'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="gallery-tab"
                      className="absolute inset-0 rounded-full bg-burgundy shadow-soft"
                      transition={{ duration: 0.45, ease }}
                    />
                  )}
                  {!selected && <span className="absolute inset-0 rounded-full border border-gold/40" aria-hidden="true" />}
                  <span className="relative">
                    {t.label}
                    <span className={`ml-2 text-xs ${selected ? 'text-gold-light' : 'text-charcoal/40'}`}>{count(t.id)}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-12 sm:mt-14">
            <MasonryGallery key={active} items={items} />
          </div>
        </div>
      </section>

      <section aria-labelledby="inspire-title" className="pb-20 sm:pb-24">
        <div className="container-lux">
          <div className="relative grid items-center gap-8 overflow-hidden rounded-[2.5rem] border border-gold/30 bg-white px-6 py-12 shadow-soft sm:px-12 lg:grid-cols-[1fr_auto] lg:py-14">
            <div>
              <Crown className="h-6 w-8 text-gold" />
              <h2 id="inspire-title" className="mt-4 text-3xl font-medium text-burgundy sm:text-4xl">
                Seen something you love?
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-charcoal/70">
                Send us a screenshot or your own inspiration photo — we will design a cake around it, in your colours
                and your favourite flavour.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                href={whatsappLink('Hello Royal Cake Castle! I saw a design in your gallery and would like something similar. Can I share a photo?')}
                external
                size="lg"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Share Your Idea
              </Button>
              {instagram && (
                <Button href={instagram.href} external variant="outline" size="lg">
                  <FaInstagram className="h-5 w-5" aria-hidden="true" />
                  Follow Us
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
