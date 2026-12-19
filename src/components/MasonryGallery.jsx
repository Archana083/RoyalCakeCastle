import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuExpand } from 'react-icons/lu';
import Img from './ui/Img';
import Lightbox from './Lightbox';
import { ease } from '../utils/motion';

/** Masonry photo grid with hover reveal and a click-to-open lightbox. */
export default function MasonryGallery({ items, columns = 'columns-1 sm:columns-2 lg:columns-3' }) {
  const [index, setIndex] = useState(null);

  return (
    <>
      <motion.ul layout className={`${columns} gap-5 lg:gap-6`}>
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.li
              layout
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease }}
              className="mb-5 break-inside-avoid lg:mb-6"
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open image: ${item.caption}`}
                className="group relative block w-full overflow-hidden rounded-[1.75rem] bg-blush text-left"
              >
                <Img
                  id={item.id}
                  src={item.src}
                  alt={item.alt}
                  ratio={item.ratio}
                  widths={[400, 600, 800]}
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 48vw, 92vw"
                  className="w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                  style={{ aspectRatio: `1 / ${item.ratio}` }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-burgundy/0 opacity-0 transition-all duration-500 group-hover:bg-burgundy/45 group-hover:opacity-100 group-focus-visible:bg-burgundy/45 group-focus-visible:opacity-100"
                >
                  <span className="grid h-12 w-12 translate-y-3 place-items-center rounded-full border border-gold bg-cream/10 text-cream backdrop-blur transition-transform duration-500 group-hover:translate-y-0">
                    <LuExpand className="h-5 w-5" />
                  </span>
                  <span className="translate-y-3 px-4 text-center font-display text-lg italic text-cream transition-transform duration-500 group-hover:translate-y-0">
                    {item.caption}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[1.25rem] border border-gold/0 transition-colors duration-700 group-hover:border-gold/60"
                />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox images={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
