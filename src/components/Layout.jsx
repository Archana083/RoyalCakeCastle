import { Suspense, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import PageLoader from './PageLoader';
import { ease } from '../utils/motion';

/** Keeps the outgoing page rendered while its exit animation plays. */
function FrozenOutlet() {
  const outlet = useOutlet();
  const [frozen] = useState(outlet);
  return frozen;
}

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-burgundy focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Navbar />

      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <motion.main
          id="main"
          key={pathname}
          className="overflow-x-clip"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease } }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.3, ease } }}
        >
          <Suspense fallback={<PageLoader />}>
            <FrozenOutlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
