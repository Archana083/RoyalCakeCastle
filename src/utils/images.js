/**
 * Image helpers.
 * Photos are served from the Unsplash CDN, which resizes and converts them
 * (WebP/AVIF) on the fly, so each device only downloads the size it needs.
 * To use your own photos, put them in /public/images and pass `src` to <Img>.
 */
const CDN = 'https://images.unsplash.com/photo-';

export function imageUrl(id, { w = 800, ratio, q = 75 } = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: String(q) });
  if (ratio) params.set('h', String(Math.round(w * ratio)));
  return `${CDN}${id}?${params.toString()}`;
}

export function imageSrcSet(id, widths, ratio, q) {
  return widths.map((w) => `${imageUrl(id, { w, ratio, q })} ${w}w`).join(', ');
}

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
