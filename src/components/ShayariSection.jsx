import { Feather } from 'lucide-react';
import { SHAYARI_CARDS } from '../data/weddingContent';
import { useReveal } from '../hooks/useReveal';
import { CornerFiligree, OrnamentDivider } from './OrnamentDivider';

function ShayariCard({ item, index }) {
  const [ref, isVisible] = useReveal({ threshold: 0.12 });

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
      className={`group relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 royal-card-surface p-6 sm:p-8 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#F5D061]/70 hover:shadow-[0_24px_60px_-18px_rgba(88,17,30,0.75),0_0_28px_-8px_rgba(245,208,97,0.3)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Subtle Hover Shimmer Sweep */}
      <div
        className="pointer-events-none absolute -inset-x-10 -top-24 h-40 rotate-12 bg-gradient-to-r from-transparent via-[#F5D061]/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />

      <CornerFiligree />

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          {/* Top Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#3B0712]/70 px-3 py-1 font-mono text-[11px] tracking-wide text-[#F5D061]">
              {item.tag}
            </span>
            <span className="inline-flex items-center gap-1 font-display text-[10px] tracking-[0.22em] text-[#D4AF37]/85 uppercase">
              <Feather className="h-3 w-3 text-[#D4AF37]" />
              {item.category}
            </span>
          </div>

          {/* Couplet / Quote */}
          <blockquote className="mt-6 space-y-2 font-serif text-lg sm:text-xl italic leading-relaxed text-[#FAF3E0]">
            {item.lines.map((line, idx) => (
              <p key={idx} className="transition-colors duration-300 group-hover:text-[#FFF8E7]">
                {line}
              </p>
            ))}
          </blockquote>
        </div>

        {/* Footer Note */}
        <div className="border-t border-[#D4AF37]/20 pt-4">
          <p className="text-xs sm:text-sm text-[#E6D5B8]/75 tracking-wide">
            {item.note}
          </p>
        </div>
      </div>
    </article>
  );
}

export function ShayariSection() {
  const [headerRef, headerVisible] = useReveal({ threshold: 0.2 });

  return (
    <section
      id="shayari"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,7,18,0.34)_0%,_transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mx-auto max-w-2xl text-center transition-all duration-700 ease-out ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="font-display text-xs sm:text-sm tracking-[0.32em] text-[#D4AF37] uppercase">
            Mehfil-e-Sukhan &amp; Status Codes
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-wide gold-gradient-text">
            Shayari &amp; Royal Quotes
          </h2>
          <OrnamentDivider compact className="my-6" />
          <p className="font-serif text-lg sm:text-xl italic text-[#E6D5B8]/85">
            Heartfelt blessings, sisterly love, and shayari for a timeless new beginning.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SHAYARI_CARDS.map((item, index) => (
            <ShayariCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
