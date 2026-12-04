import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/weddingContent';
import { useReveal } from '../hooks/useReveal';
import { OrnamentDivider } from './OrnamentDivider';

function GalleryCard({ photo, index, onOpen }) {
  const [ref, isVisible] = useReveal({ threshold: 0.1 });
  const isFeatured = Boolean(photo.featured);

  return (
    <figure
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#12090C] via-[#09090B] to-[#3B0712]/65 p-3 sm:p-3.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.95)] transition-all duration-700 ease-out hover:-translate-y-2.5 ${photo.tiltClass} hover:border-[#F5D061] hover:shadow-[0_28px_65px_-16px_rgba(88,17,30,0.85),0_0_32px_-8px_rgba(245,208,97,0.35)] ${
        isFeatured ? 'sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6' : ''
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {/* Inner Gold-Rimmed Frame */}
      <button
        type="button"
        onClick={() => onOpen(photo)}
        aria-label={`Inspect ${photo.title}`}
        className={`relative w-full overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#09090B] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D061] ${
          isFeatured ? 'aspect-[4/3] lg:col-span-7' : 'aspect-[3/4]'
        }`}
      >
        <img
          src={encodeURI(photo.src)}
          alt={photo.alt}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            isFeatured ? 'object-center' : 'object-top'
          }`}
        />

        {/* Subtle Dark-Luxury Vignette */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-[#09090B]/25 opacity-80 transition-opacity duration-500 group-hover:opacity-65"
          aria-hidden="true"
        />

        {/* Top Endpoint Pill */}
        <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/50 bg-[#09090B]/75 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#F5D061] backdrop-blur-md">
          {photo.endpoint}
        </span>

        {/* Zoom Affordance */}
        <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#09090B]/75 text-[#F5D061] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105">
          <Expand className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* Caption Area */}
      <figcaption
        className={`flex flex-1 flex-col justify-between px-2 pt-4 pb-2 ${
          isFeatured ? 'lg:col-span-5 lg:px-4 lg:py-4' : ''
        }`}
      >
        <div>
          <h3 className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#F5D061] transition-colors duration-300 group-hover:text-[#FFF2B2]">
            {photo.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#E6D5B8]/80">
            {photo.caption}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-[#D4AF37]/45 to-transparent" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4AF37]/80 uppercase">
            Mubarak
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

export function GallerySection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 });
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/15 bg-gradient-to-b from-[#09090B] via-[#12090C] to-[#09090B]"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.32em] text-[#D4AF37] uppercase">
            Tasveer-e-Shadi • Curated Frames
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-wide gold-gradient-text">
            Royal Photo Gallery
          </h2>
          <OrnamentDivider compact className="my-6" />
          <p className="font-serif text-lg sm:text-xl italic text-[#E6D5B8]/85">
            Precious wedding memories, radiant smiles, and timeless moments — framed in 24k shimmer.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo, index) => (
            <GalleryCard
              key={photo.id}
              photo={photo}
              index={index}
              onOpen={setSelectedPhoto}
            />
          ))}
        </div>
      </div>

      {/* Lightweight Showcase Lightbox */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/90 p-4 backdrop-blur-md animate-[fade-up_0.25s_ease-out_both]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#D4AF37]/60 bg-[#12090C] p-3 sm:p-5 shadow-[0_30px_90px_-15px_rgba(0,0,0,1),0_0_40px_-10px_rgba(212,175,55,0.35)]"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#09090B]/85 text-[#F5D061] transition-colors hover:bg-[#58111E]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex justify-center overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#09090B]">
              <img
                src={encodeURI(selectedPhoto.src)}
                alt={selectedPhoto.alt}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-1">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#D4AF37]">
                {selectedPhoto.endpoint}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#F5D061]">
                {selectedPhoto.title}
              </h3>
              <p className="text-sm text-[#E6D5B8]/85">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
