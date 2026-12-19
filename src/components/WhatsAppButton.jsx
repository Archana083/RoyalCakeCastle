import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { generalOrderLink } from '../utils/whatsapp';
import { ease } from '../utils/motion';

/** Floating WhatsApp order button, always within thumb reach on mobile. */
export default function WhatsAppButton() {
  return (
    <motion.a
      href={generalOrderLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 1.6, ease }}
      className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-burgundy opacity-0 shadow-soft ring-1 ring-gold/25 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Order on WhatsApp
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.7)] ring-4 ring-white transition-transform duration-300 group-hover:scale-105">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping [animation-duration:2.6s]"
        />
        <FaWhatsapp className="relative h-7 w-7" aria-hidden="true" />
      </span>
    </motion.a>
  );
}
