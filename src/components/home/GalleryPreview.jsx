import { LuArrowRight } from 'react-icons/lu';
import SectionHeading from '../ui/SectionHeading';
import Button from '../Button';
import MasonryGallery from '../MasonryGallery';
import { gallery } from '../../data/gallery';

const preview = gallery.slice(0, 6);

export default function GalleryPreview() {
  return (
    <section aria-labelledby="gallery-preview-title" className="section-y relative bg-white">
      <div className="container-lux">
        <SectionHeading
          id="gallery-preview-title"
          eyebrow="Our Gallery"
          title="A Little Gallery of Sweetness"
          subtitle="A peek at the kind of creations that make celebrations sweeter. Tap any image to view it up close."
        />
        <div className="mt-14 sm:mt-16">
          <MasonryGallery items={preview} />
        </div>
        <div className="mt-8 flex justify-center">
          <Button to="/gallery" variant="outline" size="lg">
            View Full Gallery
            <LuArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
