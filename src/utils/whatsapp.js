import { siteConfig, isPlaceholderWhatsApp } from '../config/siteConfig';

if (import.meta.env.DEV && isPlaceholderWhatsApp) {
  console.warn(
    '[Royal Cake Castle] WhatsApp number is still a placeholder. Update `whatsappNumber` in src/config/siteConfig.js.',
  );
}

/** Build a wa.me link with a prefilled, URL-encoded message. */
export function whatsappLink(message = siteConfig.whatsappMessages.general) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalOrderLink = () => whatsappLink(siteConfig.whatsappMessages.general);

/** productOrderLink('Red Velvet Cake') or productOrderLink({ name, size, quantity, note, total }) */
export const productOrderLink = (product) =>
  whatsappLink(siteConfig.whatsappMessages.product(typeof product === 'string' ? { name: product } : product));

export const occasionOrderLink = (occasion) => whatsappLink(siteConfig.whatsappMessages.occasion(occasion));

/** Open WhatsApp in a new tab (must be called from a user gesture). */
export function openWhatsApp(message) {
  window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
}
