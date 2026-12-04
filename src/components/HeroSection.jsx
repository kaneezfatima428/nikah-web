import { ChevronDown, Sparkles } from 'lucide-react';
import { HERO_CONTENT } from '../data/weddingContent';
import { OrnamentDivider } from './OrnamentDivider';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-24 pb-20 sm:px-6 lg:px-8"
    >
       {/* Ambient Royal Maroon & Gold Radial Glows */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(88,17,30,0.52)_0%,_rgba(59,7,18,0.35)_38%,_#09090B_80%)]" />
        <div className="absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/[0.07] blur-[120px] animate-[gold-pulse_6s_ease-in-out_infinite]" />
        <div className="absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-[#58111E]/35 blur-[110px]" />
      </div> 

      {/* Architectural Arch Frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 lg:inset-12 rounded-3xl border border-[#D4AF37]/20"
        aria-hidden="true"
      >
        <div className="absolute inset-2 rounded-[1.25rem] border border-[#D4AF37]/10" />
        {/* Floating Gold Corners */}
        <span className="absolute -top-[1px] -left-[1px] h-10 w-10 rounded-tl-3xl border-t-2 border-l-2 border-[#D4AF37]/70" />
        <span className="absolute -top-[1px] -right-[1px] h-10 w-10 rounded-tr-3xl border-t-2 border-r-2 border-[#D4AF37]/70" />
        <span className="absolute -bottom-[1px] -left-[1px] h-10 w-10 rounded-bl-3xl border-b-2 border-l-2 border-[#D4AF37]/70" />
        <span className="absolute -bottom-[1px] -right-[1px] h-10 w-10 rounded-br-3xl border-b-2 border-r-2 border-[#D4AF37]/70" />
      </div>

      {/* Hero Centerpiece */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Status Pill (rendered only when provided) */}
        {HERO_CONTENT.statusBadge && (
          <div
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#3B0712]/70 px-4 py-1.5 backdrop-blur-md shadow-[0_0_24px_-4px_rgba(212,175,55,0.35)] animate-[fade-up_0.7s_ease-out_both]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5D061] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5D061]" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] text-[#F5D061] uppercase">
              {HERO_CONTENT.statusBadge}
            </span>
          </div>
        )}

        {/* Pre-title */}
        <p
          className="mt-7 font-display text-xs sm:text-sm tracking-[0.34em] text-[#D4AF37] uppercase animate-[fade-up_0.85s_0.1s_ease-out_both]"
        >
          {HERO_CONTENT.preTitle}
        </p>

        {/* Bold Royal Title */}
        <h1
          className="mt-4 font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-wide leading-[1.06] gold-gradient-text animate-[fade-up_0.95s_0.18s_ease-out_both,shimmer_7s_linear_infinite] drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]"
        >
          {HERO_CONTENT.title}
        </h1>

        {/* Ornamental Gold Divider with Gold Pulse */}
        <div className="my-7 sm:my-9 animate-[fade-up_1s_0.28s_ease-out_both]">
          <OrnamentDivider />
        </div>

        {/* Celebratory Tagline / Description */}
        {HERO_CONTENT.tagline && (
          <p
            className="mx-auto max-w-2xl font-serif text-2xl sm:text-3xl md:text-4xl font-medium italic text-[#FAF3E0] leading-snug animate-[fade-up_1.05s_0.36s_ease-out_both]"
          >
            {HERO_CONTENT.tagline}
          </p>
        )}

        {(HERO_CONTENT.description || HERO_CONTENT.subTagline) && (
          <p
            className="mx-auto mt-4 max-w-2xl font-serif text-xl sm:text-2xl italic text-[#FAF3E0]/90 leading-relaxed animate-[fade-up_1.1s_0.46s_ease-out_both]"
          >
            {HERO_CONTENT.description || HERO_CONTENT.subTagline}
          </p>
        )}

        {/* Subtle Showcase Badges (Purely Decorative) */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-3 animate-[fade-up_1.15s_0.56s_ease-out_both]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#12090C]/85 px-4 py-2 text-xs font-mono tracking-wider text-[#E6D5B8]">
            <Sparkles className="h-3.5 w-3.5 text-[#F5D061]" />
            Protocol: Ishq v2.0
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#12090C]/85 px-4 py-2 text-xs font-mono tracking-wider text-[#E6D5B8]">
            Latency: Dil-to-Dil 0ms
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#12090C]/85 px-4 py-2 text-xs font-mono tracking-wider text-[#E6D5B8]">
            License: Forever &amp; Always
          </span>
        </div>

        {/* Scroll Prompt */}
        <div className="mt-14 flex justify-center animate-[fade-up_1.2s_0.68s_ease-out_both]">
          <a
            href="#shayari"
            className="group inline-flex flex-col items-center gap-2 text-xs font-mono tracking-[0.22em] text-[#D4AF37]/80 uppercase transition-colors duration-300 hover:text-[#F5D061]"
          >
            <span>Enter The Mehfil</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#3B0712]/40 transition-all duration-300 group-hover:translate-y-1 group-hover:border-[#F5D061] group-hover:shadow-[0_0_16px_rgba(245,208,97,0.35)]">
              <ChevronDown className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
