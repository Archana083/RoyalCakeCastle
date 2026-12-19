import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu';
import Dialog from './ui/Dialog';
import { imageUrl } from '../utils/images';
import { ease } from '../utils/motion';

const fullSize = (img) => img.src ?? imageUrl(img.id, { w: 1400, ratio: img.ratio, q: 80 });

const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir * -60 }),
};

/** Full-screen gallery viewer: arrows, keyboard (← → Esc) and swipe support. */
export default function Lightbox({ images, index, onClose, onChange }) {
  const open = index !== null;
  const [dir, setDir] = useState(1);
  const [last, setLast] = useState(index ?? 0);
  if (open && index !== last) setLast(index);
  const current = images[open ? index : last];

  const go = useCallback(
    (step) => {
      setDir(step);
      onChange((i) => (i + step + images.length) % images.length);
    },
    [images.length, onChange],
  );

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  // preload neighbours so browsing feels instant
  useEffect(() => {
    if (!open) return;
    [1, -1].forEach((step) => {
      const img = images[(index + step + images.length) % images.length];
      new Image().src = fullSize(img);
    });
  }, [open, index, images]);

  const navBtn =
    'grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-white/5 text-cream backdrop-blur transition hover:border-gold hover:bg-gold hover:text-burgundy-deep';

  return (
    <Dialog
      open={open}
      onClose={onClose}
      label="Cake gallery viewer"
      overlayClassName="bg-burgundy-deep/95 backdrop-blur-sm"
      panelClassName="flex h-full w-full flex-col"
      panelMotion={{
        initial: { opacity: 0, scale: 0.98 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.98 },
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 text-cream sm:px-8">
        <p className="text-xs uppercase tracking-[0.28em] text-gold" aria-live="polite">
          {String((open ? index : last) + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </p>
        <button type="button" onClick={onClose} aria-label="Close gallery" data-autofocus className={navBtn}>
          <LuX className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-24"
        onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.figure
            key={current.id}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -70) go(1);
              else if (info.offset.x > 70) go(-1);
            }}
            className="flex max-h-full cursor-grab flex-col items-center [--lb-max:calc(100vw-2rem)] active:cursor-grabbing sm:[--lb-max:calc(100vw-12rem)]"
          >
            <img
              src={fullSize(current)}
              alt={current.alt}
              draggable="false"
              width={1400}
              height={Math.round(1400 * current.ratio)}
              className="block h-auto rounded-2xl bg-white/5 bg-cover bg-center object-cover shadow-2xl"
              style={{
                width: `min(var(--lb-max), calc(72dvh / ${current.ratio}))`,
                aspectRatio: `1 / ${current.ratio}`,
                backgroundImage: current.src ? undefined : `url("${imageUrl(current.id, { w: 600, ratio: current.ratio })}")`,
              }}
            />
            <figcaption className="mt-5 text-center font-display text-lg italic text-cream/90">
              {current.caption}
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous image"
          className={`${navBtn} absolute left-3 hidden sm:left-8 sm:grid`}
        >
          <LuChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next image"
          className={`${navBtn} absolute right-3 hidden sm:right-8 sm:grid`}
        >
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* mobile controls */}
      <div className="flex items-center justify-center gap-4 pb-8 pt-4 sm:hidden">
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={navBtn}>
          <LuChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-xs text-cream/60">Swipe to browse</span>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className={navBtn}>
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>
    </Dialog>
  );
}
