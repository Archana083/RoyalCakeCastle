import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMenu, LuX, LuPhone } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import Logo from './Logo';
import Button from './Button';
import { navLinks } from '../data/content';
import { siteConfig } from '../config/siteConfig';
import { generalOrderLink } from '../utils/whatsapp';
import useScrolled from '../hooks/useScrolled';
import useLockBodyScroll from '../hooks/useLockBodyScroll';
import { ease } from '../utils/motion';

export default function Navbar() {
  const scrolled = useScrolled(40);
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(70);
  const headerRef = useRef(null);
  useLockBodyScroll(open);

  // close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const toggleMenu = () => {
    if (!open && headerRef.current) setMenuTop(headerRef.current.getBoundingClientRect().bottom);
    setOpen((v) => !v);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
          scrolled || open
            ? 'bg-cream/90 shadow-[0_1px_0_rgba(201,164,92,0.35),0_12px_30px_-20px_rgba(74,20,40,0.25)] backdrop-blur-lg'
            : 'bg-cream'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`container-lux flex items-center justify-between transition-[height] duration-500 ${
            scrolled ? 'h-[70px]' : 'h-20 lg:h-24'
          }`}
        >
          <Logo />

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `group relative py-2 text-[12.5px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                      isActive ? 'text-burgundy' : 'text-charcoal/70 hover:text-burgundy'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-underline"
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-px w-full bg-gold"
                          transition={{ duration: 0.5, ease }}
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-gold/60 transition-transform duration-500 ease-out group-hover:scale-x-100"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button href={generalOrderLink()} external size="sm" className="hidden sm:inline-flex lg:h-11 lg:px-6">
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              Order Now
            </Button>
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid h-11 w-11 place-items-center rounded-full border border-burgundy/20 text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-cream lg:hidden"
            >
              {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              style={{ top: menuTop }}
              initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
              exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.55, ease }}
              className="fixed inset-x-0 bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-gold/30 bg-cream lg:hidden"
            >
              <motion.ul
                className="container-lux flex flex-col pt-4"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
              >
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
                    }}
                    className="border-b border-gold/20"
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-baseline gap-4 py-4 font-display text-[1.8rem] ${
                          isActive ? 'italic text-gold-dark' : 'text-burgundy'
                        }`
                      }
                    >
                      <span className="font-sans text-xs not-italic tracking-widest text-gold-dark">0{i + 1}</span>
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
                <motion.li
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                  }}
                  className="mt-8 flex flex-col gap-3 pb-10"
                >
                  <Button href={generalOrderLink()} external size="lg" className="w-full">
                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    Order Now on WhatsApp
                  </Button>
                  <Button href={`tel:${siteConfig.contact.phoneHref}`} variant="outline" size="lg" className="w-full">
                    <LuPhone className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.contact.phoneDisplay}
                  </Button>
                </motion.li>
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
