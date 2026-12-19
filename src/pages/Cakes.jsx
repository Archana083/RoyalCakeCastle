import { useDeferredValue, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuSearch, LuX, LuSlidersHorizontal, LuCakeSlice } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Seo from '../components/Seo';
import PageHeader from '../components/PageHeader';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { products, categories } from '../data/products';
import { whatsappLink } from '../utils/whatsapp';
import { ease } from '../utils/motion';

const sorts = {
  featured: { label: 'Featured', fn: (a, b) => Number(!!b.featured) - Number(!!a.featured) },
  'price-asc': { label: 'Price: Low to High', fn: (a, b) => a.sizes[0].price - b.sizes[0].price },
  'price-desc': { label: 'Price: High to Low', fn: (a, b) => b.sizes[0].price - a.sizes[0].price },
  name: { label: 'Name: A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
};

const normalise = (s) => s.toLowerCase().normalize('NFKD');

export default function Cakes() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? 'all';
  const sort = sorts[params.get('sort')] ? params.get('sort') : 'featured';
  const deferredQuery = useDeferredValue(query);
  const searching = query !== deferredQuery;

  const update = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (!value || value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const results = useMemo(() => {
    const q = normalise(deferredQuery.trim());
    return products
      .filter((p) => category === 'all' || p.category === category)
      .filter(
        (p) =>
          !q ||
          normalise(`${p.name} ${p.short} ${p.notes.join(' ')} ${p.category}`).includes(q),
      )
      .sort(sorts[sort].fn);
  }, [deferredQuery, category, sort]);

  const countFor = (id) => (id === 'all' ? products.length : products.filter((p) => p.category === id).length);
  const hasFilters = query || category !== 'all';

  return (
    <>
      <Seo
        title="Our Cakes"
        description="Explore the Royal Cake Castle menu — chocolate truffle, red velvet, black forest, cheesecakes, designer birthday cakes and tiered wedding cakes. Order on WhatsApp."
        image="1578985545062-69928b1d9587"
      />
      <PageHeader
        eyebrow="The Royal Menu"
        title="Our Cakes"
        subtitle="Handcrafted classics, indulgent chocolate creations and showstopping designer cakes — each baked to order."
        image="1578985545062-69928b1d9587"
      />

      <section aria-label="Cake catalogue" className="section-y !pt-14 sm:!pt-16">
        <div className="container-lux">
          {/* ── Toolbar ─────────────────────────── */}
          <div className="rounded-[2rem] border border-gold/25 bg-white p-4 shadow-soft sm:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <label className="relative flex-1">
                <span className="sr-only">Search cakes</span>
                <LuSearch
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-dark"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => update('q', e.target.value, '')}
                  placeholder="Search by cake, flavour or ingredient…"
                  className="field !rounded-full !pl-12 !pr-12 [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => update('q', '', '')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-charcoal/50 transition hover:bg-blush hover:text-burgundy"
                  >
                    <LuX className="h-4 w-4" />
                  </button>
                )}
              </label>
              <label className="relative flex items-center gap-2 md:w-60">
                <LuSlidersHorizontal className="pointer-events-none absolute left-4 h-4 w-4 text-gold-dark" aria-hidden="true" />
                <span className="sr-only">Sort cakes</span>
                <select
                  value={sort}
                  onChange={(e) => update('sort', e.target.value, 'featured')}
                  className="field cursor-pointer appearance-none !rounded-full !pl-11"
                >
                  {Object.entries(sorts).map(([id, s]) => (
                    <option key={id} value={id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div
              role="tablist"
              aria-label="Filter by category"
              className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {[{ id: 'all', label: 'All Cakes' }, ...categories].map((c) => {
                const selected = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => update('category', c.id, 'all')}
                    className={`relative h-10 shrink-0 rounded-full px-4 text-[13px] font-medium transition-colors duration-300 ${
                      selected ? 'text-cream' : 'text-burgundy hover:bg-blush/70'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="category-pill"
                        className="absolute inset-0 rounded-full bg-burgundy"
                        transition={{ duration: 0.45, ease }}
                      />
                    )}
                    <span className="relative">
                      {c.label}
                      <span className={`ml-1.5 text-[11px] ${selected ? 'text-gold-light' : 'text-charcoal/40'}`}>
                        {countFor(c.id)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Results meta ────────────────────── */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm text-charcoal/60">
            <p aria-live="polite">
              {searching ? (
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-gold border-t-transparent" />
                  Searching…
                </span>
              ) : (
                <>
                  Showing <strong className="font-medium text-burgundy">{results.length}</strong> of {products.length}{' '}
                  cakes
                </>
              )}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setParams({}, { replace: true, preventScrollReset: true })}
                className="inline-flex items-center gap-1.5 font-medium text-burgundy underline decoration-gold underline-offset-4 hover:text-gold-dark"
              >
                <LuX className="h-3.5 w-3.5" aria-hidden="true" />
                Clear filters
              </button>
            )}
          </div>

          {/* ── Grid / empty state ──────────────── */}
          {results.length > 0 ? (
            <motion.div
              layout
              className={`mt-8 grid gap-7 transition-opacity duration-300 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 ${
                searching ? 'opacity-60' : ''
              }`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((product) => (
                  <motion.div
                    key={product.slug}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease }}
                    className="flex"
                  >
                    <ProductCard product={product} animate={false} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex flex-col items-center rounded-[2rem] border border-dashed border-gold/50 bg-white/60 px-6 py-20 text-center"
            >
              <span className="grid h-20 w-20 place-items-center rounded-full bg-blush text-burgundy">
                <LuCakeSlice className="h-9 w-9" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl font-medium text-burgundy">No cakes found</h2>
              <p className="mt-3 max-w-md leading-relaxed text-charcoal/65">
                We couldn&rsquo;t find a cake matching
                {query ? <> &ldquo;{query}&rdquo;</> : ' these filters'}. Try another search — or ask us to create it for
                you.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button onClick={() => setParams({}, { replace: true, preventScrollReset: true })} variant="outline">
                  Clear Filters
                </Button>
                <Button
                  href={whatsappLink(
                    `Hello Royal Cake Castle! I am looking for ${query ? `a "${query}" cake` : 'a custom cake'}. Can you make it?`,
                  )}
                  external
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  Request a Custom Cake
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── Custom cake band ──────────────────────── */}
      <section aria-labelledby="custom-title" className="pb-20 sm:pb-24">
        <div className="container-lux">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-burgundy px-6 py-14 text-center text-cream sm:px-14">
            <div aria-hidden="true" className="absolute inset-3 rounded-[2rem] border border-gold/30" />
            <p className="eyebrow relative !text-gold">
              <span className="eyebrow-line" aria-hidden="true" />
              Bespoke Orders
              <span className="eyebrow-line" aria-hidden="true" />
            </p>
            <h2 id="custom-title" className="relative mt-5 text-3xl font-medium sm:text-5xl">
              Don&rsquo;t see your dream cake?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-cream/75">
              Every cake on our menu can be customised — or we can create something entirely new, just for you.
            </p>
            <div className="relative mt-8 flex justify-center">
              <Button
                href={whatsappLink('Hello Royal Cake Castle! I would like to discuss a custom cake design. Please share your options.')}
                external
                variant="gold"
                size="lg"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Design My Cake
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
