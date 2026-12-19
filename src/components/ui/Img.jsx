import { useCallback, useState } from 'react';
import { imageSrcSet, imageUrl } from '../../utils/images';

/**
 * Responsive, lazy-loaded image that fades in once loaded (the parent's
 * background acts as a soft placeholder while it loads).
 * - `id`: Unsplash photo id (responsive srcset generated automatically), or
 * - `src`: path to your own image (e.g. "/images/my-cake.jpg").
 * - `ratio`: height ÷ width; crops the image and reserves space to prevent layout shift.
 * - `priority`: load immediately (use only for above-the-fold images).
 */
export default function Img({
  id,
  src,
  alt,
  ratio,
  widths = [480, 768, 1080, 1440],
  sizes = '100vw',
  priority = false,
  quality,
  className = '',
  style,
  ...props
}) {
  const [loaded, setLoaded] = useState(false);
  const largest = widths[widths.length - 1];
  const dims = ratio ? { width: largest, height: Math.round(largest * ratio) } : {};

  // handles images that were already cached before React attached onLoad
  const ref = useCallback((node) => {
    if (node?.complete && node.naturalWidth) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      src={src ?? imageUrl(id, { w: widths[1] ?? widths[0], ratio, q: quality })}
      srcSet={src ? undefined : imageSrcSet(id, widths, ratio, quality)}
      sizes={src ? undefined : sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      draggable="false"
      onLoad={() => setLoaded(true)}
      className={`${className} ${loaded ? '' : '!opacity-0'}`}
      style={{ transitionProperty: 'opacity, transform', ...style }}
      {...dims}
      {...props}
    />
  );
}
