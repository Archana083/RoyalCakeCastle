import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaYoutube, FaPinterestP, FaWhatsapp, FaGoogle } from 'react-icons/fa6';
import { LuPhone, LuMail, LuMapPin } from 'react-icons/lu';
import Logo from './Logo';
import { Divider } from './ui/Ornaments';
import { navLinks } from '../data/content';
import { products } from '../data/products';
import { siteConfig } from '../config/siteConfig';
import { generalOrderLink } from '../utils/whatsapp';

const socialIcons = { Instagram: FaInstagram, Facebook: FaFacebookF, YouTube: FaYoutube, Pinterest: FaPinterestP };

function FooterHeading({ children }) {
  return <h2 className="font-display text-lg text-cream">{children}</h2>;
}

const linkClass = 'text-sm text-cream/65 transition-colors duration-300 hover:text-gold';

export default function Footer() {
  const { contact, google } = siteConfig;
  const year = new Date().getFullYear();
  const footerCakes = products.filter((p) => p.featured || p.bestseller).slice(0, 6);

  return (
    <footer className="relative overflow-hidden bg-burgundy-deep text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />

      <div className="container-lux grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">{siteConfig.description}</p>
          <ul className="mt-7 flex flex-wrap gap-3" aria-label="Social media">
            {siteConfig.social.map(({ name, href }) => {
              const Icon = socialIcons[name];
              return (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.name} on ${name}`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-burgundy-deep"
                  >
                    {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={google.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on Google Maps`}
                className="grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-burgundy-deep"
              >
                <FaGoogle className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <FooterHeading>Explore</FooterHeading>
          <ul className="mt-5 space-y-3">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <FooterHeading>Our Cakes</FooterHeading>
          <ul className="mt-5 space-y-3">
            {footerCakes.map((p) => (
              <li key={p.slug}>
                <Link to={`/cakes/${p.slug}`} className={linkClass}>
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/cakes" className="text-sm text-gold transition hover:text-gold-light">
                View all cakes →
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <FooterHeading>Visit & Contact</FooterHeading>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={`tel:${contact.phoneHref}`} className={`${linkClass} flex items-center gap-3`}>
                <LuPhone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={generalOrderLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} flex items-center gap-3`}
              >
                <FaWhatsapp className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className={`${linkClass} flex items-center gap-3 break-all`}>
                <LuMail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={google.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} flex items-start gap-3`}
              >
                <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                </address>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="container-lux flex flex-col items-center gap-4 py-7 text-center text-xs text-cream/50 sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <Divider light className="hidden scale-75 md:flex" />
          <p className="font-display text-sm italic text-cream/60">Crafting sweet memories, one cake at a time.</p>
        </div>
      </div>
    </footer>
  );
}
