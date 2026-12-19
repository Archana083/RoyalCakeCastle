import { siteConfig } from '../config/siteConfig';
import { Sparkle } from './ui/Ornaments';

export default function AnnouncementBar() {
  return (
    <div className="relative z-[60] bg-burgundy text-cream">
      <div className="container-lux flex h-9 items-center justify-center gap-3 text-center sm:h-10">
        <Sparkle className="hidden h-2.5 w-2.5 text-gold sm:block" />
        <p className="truncate text-[11px] font-light tracking-[0.18em] sm:text-xs">{siteConfig.announcement}</p>
        <Sparkle className="hidden h-2.5 w-2.5 text-gold sm:block" />
      </div>
    </div>
  );
}
