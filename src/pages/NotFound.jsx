import { motion } from 'framer-motion';
import { LuArrowLeft, LuCakeSlice } from 'react-icons/lu';
import Seo from '../components/Seo';
import Button from '../components/Button';
import { Crown, Divider, Sparkle } from '../components/ui/Ornaments';
import { ease } from '../utils/motion';

export default function NotFound({
  title = 'This Page Has Been Eaten',
  message = 'The page you are looking for may have moved, or perhaps someone simply could not resist it.',
}) {
  return (
    <section className="relative overflow-hidden">
      <Seo title="Page Not Found" description="The page you are looking for could not be found." />
      <div aria-hidden="true" className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blush blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease }}
        className="container-lux relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center"
      >
        <Crown className="h-8 w-11 text-gold" />
        <p className="mt-6 font-display text-[7rem] font-medium leading-none text-burgundy/10 sm:text-[10rem]">404</p>
        <h1 className="-mt-8 text-4xl font-medium text-burgundy sm:-mt-12 sm:text-5xl">{title}</h1>
        <Divider className="mt-7 justify-center" />
        <p className="mt-6 max-w-md leading-relaxed text-charcoal/70">{message}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button to="/" size="lg">
            <LuArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Button>
          <Button to="/cakes" variant="outline" size="lg">
            <LuCakeSlice className="h-4 w-4" aria-hidden="true" />
            Browse Our Cakes
          </Button>
        </div>
        <Sparkle className="absolute left-[15%] top-[30%] h-5 w-5 text-gold/60" />
        <Sparkle className="absolute bottom-[25%] right-[18%] h-4 w-4 text-gold/50" />
      </motion.div>
    </section>
  );
}
