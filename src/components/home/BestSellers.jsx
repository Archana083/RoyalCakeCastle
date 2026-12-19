import { motion } from 'framer-motion';
import { LuArrowRight } from 'react-icons/lu';
import SectionHeading from '../ui/SectionHeading';
import Button from '../Button';
import ProductCard from '../ProductCard';
import { products } from '../../data/products';
import { stagger } from '../../utils/motion';

const bestSellers = products.filter((p) => p.bestseller && !p.featured).slice(0, 3);

export default function BestSellers() {
  return (
    <section aria-labelledby="bestsellers-title" className="section-y relative bg-cream-dark/60">
      <div className="container-lux">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="bestsellers-title"
            align="left"
            eyebrow="Best Sellers"
            title="The Cakes Everyone Asks For"
            subtitle="Tried, loved and ordered again — the classics our customers keep coming back to."
          />
          <Button to="/cakes" variant="outline" className="shrink-0">
            View Full Menu
            <LuArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
          </Button>
        </div>

        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {bestSellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
