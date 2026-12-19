import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMinus, LuPlus, LuChevronRight, LuCheck, LuExpand, LuClock, LuPencilLine, LuMessageCircle } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Seo from '../components/Seo';
import Img from '../components/ui/Img';
import Button from '../components/Button';
import Lightbox from '../components/Lightbox';
import ProductCard from '../components/ProductCard';
import SectionHeading from '../components/ui/SectionHeading';
import { Divider } from '../components/ui/Ornaments';
import NotFound from './NotFound';
import { getProduct, products, categoryLabel } from '../data/products';
import { formatPrice } from '../utils/images';
import { productOrderLink, whatsappLink } from '../utils/whatsapp';
import { ease, stagger } from '../utils/motion';

const MAX_QTY = 10;
const NOTE_LIMIT = 40;

const tabs = [
  { id: 'description', label: 'Description' },
  { id: 'notes', label: 'Flavour Notes' },
  { id: 'care', label: 'Care & Serving' },
];

const careTips = [
  'Keep refrigerated until about 30 minutes before serving.',
  'Use a warm, dry knife for clean, beautiful slices.',
  'Best enjoyed within 2 days; store leftovers covered in the fridge.',
  'Carry the box flat and avoid direct sunlight while travelling.',
];

export default function CakeDetails() {
  const { slug } = useParams();
  const product = getProduct(slug);

  if (!product) {
    return (
      <NotFound
        title="Cake Not Found"
        message="We couldn't find that cake — it may have been renamed or removed from the menu. Explore our full collection instead."
      />
    );
  }
  // key resets all local state when moving between cakes
  return <CakeView key={product.slug} product={product} />;
}

function CakeView({ product }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [sizeIndex, setSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [tab, setTab] = useState('description');

  const size = product.sizes[sizeIndex];
  const total = size.price * quantity;
  const images = product.images.map((img, i) => ({ ...img, ratio: 1.2, caption: `${product.name} — ${i + 1}` }));
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category && p.bestseller),
  ].slice(0, 3);

  const orderHref = productOrderLink({
    name: product.name,
    size: size.label,
    quantity,
    note: note.trim(),
    total: formatPrice(total),
  });

  return (
    <>
      <Seo title={product.name} description={`${product.short} ${product.description}`.slice(0, 160)} image={product.images[0].id} />

      <section className="relative pb-20 pt-8 sm:pb-24 sm:pt-10">
        <div aria-hidden="true" className="absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-blush/70 blur-3xl" />
        <div className="container-lux relative">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-charcoal/55">
              <li>
                <Link to="/" className="hover:text-burgundy">Home</Link>
              </li>
              <LuChevronRight className="h-3 w-3 text-gold" aria-hidden="true" />
              <li>
                <Link to="/cakes" className="hover:text-burgundy">Our Cakes</Link>
              </li>
              <LuChevronRight className="h-3 w-3 text-gold" aria-hidden="true" />
              <li>
                <Link to={`/cakes?category=${product.category}`} className="hover:text-burgundy">
                  {categoryLabel(product.category)}
                </Link>
              </li>
              <LuChevronRight className="h-3 w-3 text-gold" aria-hidden="true" />
              <li aria-current="page" className="text-burgundy">{product.name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-16">
            {/* ── Images ──────────────────────── */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
              <div className="relative">
                <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.25rem] border border-gold/60 sm:translate-x-4 sm:translate-y-4" />
                <button
                  type="button"
                  onClick={() => setLightbox(imageIndex)}
                  aria-label="View larger image"
                  className="group relative block aspect-[5/6] w-full overflow-hidden rounded-[2.25rem] bg-blush shadow-luxe"
                >
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={imageIndex}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease }}
                    >
                      <Img
                        id={images[imageIndex].id}
                        src={images[imageIndex].src}
                        alt={images[imageIndex].alt}
                        ratio={1.2}
                        widths={[600, 900, 1200]}
                        sizes="(min-width: 1024px) 600px, 92vw"
                        priority
                        className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <span className="absolute bottom-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-burgundy shadow-soft transition group-hover:bg-gold">
                    <LuExpand className="h-5 w-5" aria-hidden="true" />
                  </span>
                </button>
              </div>

              {images.length > 1 && (
                <ul className="mt-8 flex gap-3" aria-label="Choose image">
                  {images.map((img, i) => (
                    <li key={img.id}>
                      <button
                        type="button"
                        onClick={() => setImageIndex(i)}
                        aria-label={`Show image ${i + 1}`}
                        aria-pressed={i === imageIndex}
                        className={`relative block h-20 w-20 overflow-hidden rounded-2xl bg-blush transition-all duration-300 sm:h-24 sm:w-24 ${
                          i === imageIndex ? 'ring-2 ring-gold ring-offset-2 ring-offset-cream' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        <Img id={img.id} src={img.src} alt="" ratio={1} widths={[160, 240]} sizes="96px" className="h-full w-full object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>

            {/* ── Order panel ─────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="lg:pt-4"
            >
              <p className="eyebrow">
                <span className="eyebrow-line" aria-hidden="true" />
                {categoryLabel(product.category)}
              </p>
              <h1 className="mt-4 text-[2.5rem] font-medium leading-[1.08] text-burgundy sm:text-5xl lg:text-[3.4rem]">
                {product.name}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-charcoal/70">{product.short}</p>

              <div className="mt-7 flex items-baseline gap-3">
                <motion.span
                  key={total}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-display text-4xl text-burgundy"
                >
                  {formatPrice(total)}
                </motion.span>
                <span className="text-sm text-charcoal/50">
                  {quantity > 1 ? `${quantity} × ${formatPrice(size.price)}` : `for ${size.label}`}
                </span>
              </div>
              <Divider className="mt-7" />

              <fieldset className="mt-8">
                <legend className="text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal/60">Choose a size</legend>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {product.sizes.map((s, i) => {
                    const selected = i === sizeIndex;
                    return (
                      <label
                        key={s.label}
                        className={`relative cursor-pointer rounded-2xl border px-4 py-3.5 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold ${
                          selected ? 'border-burgundy bg-burgundy text-cream shadow-soft' : 'border-gold/40 bg-white text-burgundy hover:border-burgundy/60'
                        }`}
                      >
                        <input type="radio" name="size" value={s.label} checked={selected} onChange={() => setSizeIndex(i)} className="sr-only" />
                        <span className="block font-medium">{s.label}</span>
                        <span className={`mt-0.5 block text-xs ${selected ? 'text-cream/70' : 'text-charcoal/50'}`}>{s.serves}</span>
                        <span className={`mt-1.5 block text-sm ${selected ? 'text-gold-light' : 'text-charcoal/70'}`}>{formatPrice(s.price)}</span>
                        {selected && <LuCheck className="absolute right-3 top-3 h-4 w-4 text-gold" aria-hidden="true" />}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 grid gap-6 sm:grid-cols-[auto_1fr]">
                <div>
                  <p id="qty-label" className="text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal/60">Quantity</p>
                  <div role="group" aria-labelledby="qty-label" className="mt-3 inline-flex h-12 items-center rounded-full border border-gold/40 bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="grid h-12 w-12 place-items-center rounded-full text-burgundy transition hover:bg-blush disabled:opacity-30"
                    >
                      <LuMinus className="h-4 w-4" />
                    </button>
                    <span aria-live="polite" className="w-10 text-center font-display text-xl text-burgundy">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(MAX_QTY, q + 1))}
                      disabled={quantity >= MAX_QTY}
                      aria-label="Increase quantity"
                      className="grid h-12 w-12 place-items-center rounded-full text-burgundy transition hover:bg-blush disabled:opacity-30"
                    >
                      <LuPlus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div>
                  <label htmlFor="cake-note" className="flex items-baseline justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal/60">
                    Message on cake
                    <span className="normal-case tracking-normal text-charcoal/40">
                      {note.length}/{NOTE_LIMIT} · optional
                    </span>
                  </label>
                  <input
                    id="cake-note"
                    type="text"
                    value={note}
                    maxLength={NOTE_LIMIT}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g. Happy Birthday Aanya"
                    className="field mt-3 !h-12 !rounded-full !py-0"
                  />
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href={orderHref} external size="lg" className="flex-1">
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  Order on WhatsApp
                </Button>
                <Button
                  href={whatsappLink(`Hello Royal Cake Castle! I have a question about the ${product.name}.`)}
                  external
                  variant="outline"
                  size="lg"
                >
                  <LuMessageCircle className="h-4 w-4" aria-hidden="true" />
                  Ask a Question
                </Button>
              </div>
              <p className="mt-3 text-xs text-charcoal/50">
                Your selected size, quantity and message are added to the WhatsApp message automatically. Prices are
                indicative and confirmed on WhatsApp.
              </p>

              <ul className="mt-8 grid gap-3 border-t border-dashed border-gold/40 pt-7 text-sm text-charcoal/70 sm:grid-cols-3">
                <li className="flex items-center gap-2.5"><LuClock className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" /> Baked to order</li>
                <li className="flex items-center gap-2.5"><LuPencilLine className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" /> Custom message</li>
                <li className="flex items-center gap-2.5"><FaWhatsapp className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" /> Easy WhatsApp order</li>
              </ul>
            </motion.div>
          </div>

          {/* ── Tabs ─────────────────────────── */}
          <div className="mt-20 rounded-[2rem] border border-gold/25 bg-white p-6 shadow-soft sm:p-10">
            <div role="tablist" aria-label="Cake information" className="flex gap-6 overflow-x-auto border-b border-gold/25 [scrollbar-width:none]">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`panel-${t.id}`}
                  onClick={() => setTab(t.id)}
                  className={`relative shrink-0 pb-4 font-display text-lg transition-colors ${tab === t.id ? 'text-burgundy' : 'text-charcoal/45 hover:text-burgundy'}`}
                >
                  {t.label}
                  {tab === t.id && (
                    <motion.span layoutId="detail-tab" className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" transition={{ duration: 0.4, ease }} />
                  )}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                id={`panel-${tab}`}
                role="tabpanel"
                aria-labelledby={`tab-${tab}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="pt-7"
              >
                {tab === 'description' && <p className="max-w-3xl text-[17px] leading-relaxed text-charcoal/75">{product.description}</p>}
                {tab === 'notes' && (
                  <ul className="flex flex-wrap gap-3">
                    {product.notes.map((n) => (
                      <li key={n} className="inline-flex items-center gap-2 rounded-full bg-blush px-5 py-2.5 text-burgundy">
                        <LuCheck className="h-4 w-4 text-gold-dark" aria-hidden="true" /> {n}
                      </li>
                    ))}
                  </ul>
                )}
                {tab === 'care' && (
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {careTips.map((tip) => (
                      <li key={tip} className="flex items-start gap-3 text-charcoal/75">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── Related ────────────────────────────── */}
      <section aria-labelledby="related-title" className="section-y bg-cream-dark/60">
        <div className="container-lux">
          <SectionHeading id="related-title" eyebrow="You May Also Love" title="More From Our Kitchen" />
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </motion.div>
        </div>
      </section>

      <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </>
  );
}
