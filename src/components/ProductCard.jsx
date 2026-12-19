import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { LuArrowUpRight } from 'react-icons/lu';
import Img from './ui/Img';
import Button from './Button';
import { fadeUp } from '../utils/motion';
import { formatPrice } from '../utils/images';
import { productOrderLink } from '../utils/whatsapp';
import { categoryLabel } from '../data/products';

export default function ProductCard({ product, animate = true }) {
  const from = product.sizes[0];
  const cover = product.images[0];
  const href = `/cakes/${product.slug}`;

  return (
    <motion.div variants={animate ? fadeUp : undefined} className="flex">
      <article className="group relative flex w-full flex-col rounded-[2rem] bg-white p-3 shadow-soft ring-1 ring-gold/15 transition-[box-shadow,transform] duration-500 hover:-translate-y-1.5 hover:shadow-luxe">
        <Link
          to={href}
          aria-label={`${product.name} — view details`}
          className="relative block overflow-hidden rounded-[1.6rem] bg-blush"
        >
          <Img
            id={cover.id}
            src={cover.src}
            alt={cover.alt}
            ratio={0.85}
            widths={[400, 600, 800]}
            sizes="(min-width: 1280px) 380px, (min-width: 640px) 45vw, 92vw"
            className="aspect-[20/17] h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
          />
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy backdrop-blur">
            {categoryLabel(product.category)}
          </span>
          <span
            aria-hidden="true"
            className="absolute right-4 top-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-burgundy text-gold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <LuArrowUpRight className="h-4 w-4" />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[1.2rem] border border-gold/0 transition-colors duration-700 group-hover:border-gold/70"
          />
        </Link>

        <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5">
          <h3 className="text-2xl font-medium leading-snug text-burgundy">
            <Link to={href} className="transition-colors hover:text-gold-dark">
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-charcoal/65">{product.short}</p>

          <div className="mt-6 flex items-end justify-between gap-4 border-t border-dashed border-gold/40 pt-5">
            <p>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-charcoal/50">
                Starting from
              </span>
              <span className="font-display text-2xl text-burgundy">{formatPrice(from.price)}</span>
              <span className="ml-1 text-xs text-charcoal/50">/ {from.label}</span>
            </p>
            <Button to={href} variant="outline" size="sm" aria-label={`View details of ${product.name}`}>
              View Details
            </Button>
          </div>

          <Button href={productOrderLink(product.name)} external className="mt-4 w-full">
            <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
            Order on WhatsApp
          </Button>
        </div>
      </article>
    </motion.div>
  );
}
