import { HeartHandshake } from 'lucide-react';
import { CLOSING_SHAYARI } from '../data/weddingContent';
import { useReveal } from '../hooks/useReveal';
import { CornerFiligree, OrnamentDivider } from './OrnamentDivider';

export function ClosingShayariSection() {
  const [ref, isVisible] = useReveal({ threshold: 0.18 });

  return (
    <section
      id="closing"
      className="relative overflow-hidden border-t border-[#D4AF37]/20 py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      {/* Rich Maroon Finale Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(88,17,30,0.62)_0%,_rgba(59,7,18,0.34)_45%,_#09090B_88%)]"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-4xl transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/45 royal-card-surface px-6 py-12 sm:px-14 sm:py-16 text-center shadow-[0_28px_80px_-20px_rgba(0,0,0,0.95),0_0_45px_-18px_rgba(212,175,55,0.35)]">
          <CornerFiligree />

          {/* Pulsing Royal Seal */}
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#3B0712]/80 text-[#F5D061] shadow-[0_0_24px_rgba(212,175,55,0.3)] animate-[gold-pulse_3.6s_ease-in-out_infinite]">
            <HeartHandshake className="h-6 w-6" />
          </div>

          <p className="mt-6 font-display text-xs sm:text-sm tracking-[0.34em] text-[#D4AF37] uppercase">
            {CLOSING_SHAYARI.eyebrow}
          </p>

          <OrnamentDivider compact className="my-6" />

          {/* Heartfelt Urdu Dua */}
          <blockquote
            dir="rtl"
            lang="ur"
            className="mx-auto max-w-3xl font-urdu text-lg sm:text-xl md:text-2xl leading-[2.45] sm:leading-[2.5] text-[#FAF3E0] tracking-normal"
          >
            {CLOSING_SHAYARI.duaText}
          </blockquote>

          {/* Celebratory Sign-Off */}
          <div className="mt-10 pt-8 border-t border-[#D4AF37]/25">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-wider gold-gradient-text">
              {CLOSING_SHAYARI.signOff}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#E6D5B8]/80">
              {CLOSING_SHAYARI.closingNote}
            </p>
            <p className="mt-6 inline-block rounded-full border border-[#D4AF37]/30 bg-[#09090B]/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#F5D061]/90">
              {CLOSING_SHAYARI.footerTag}
            </p>
          </div>
        </div>

        {/* Minimalist Single-Page Footer */}
        <footer className="mt-12 text-center text-xs font-mono tracking-[0.18em] text-[#E6D5B8]/50 uppercase">
          API Ki Shadi • Royal Showcase Edition • Pure Celebration
        </footer>
      </div>
    </section>
  );
}
