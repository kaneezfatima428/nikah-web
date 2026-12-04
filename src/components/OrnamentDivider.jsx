export function OrnamentDivider({ className = '', compact = false }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 sm:gap-5 ${className}`}
      aria-hidden="true"
    >
      <div className="h-[1px] flex-1 max-w-28 sm:max-w-44 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-[#F5D061]" />

      <div className="relative flex items-center justify-center animate-[gold-pulse_3.6s_ease-in-out_infinite]">
        <svg
          width={compact ? '64' : '92'}
          height={compact ? '24' : '32'}
          viewBox="0 0 92 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#F5D061]"
        >
          <path
            d="M46 2L52.5 11.5L64 16L52.5 20.5L46 30L39.5 20.5L28 16L39.5 11.5L46 2Z"
            stroke="url(#goldGrad)"
            strokeWidth="1.25"
            fill="rgba(88, 17, 30, 0.72)"
          />
          <circle cx="46" cy="16" r="3.5" fill="url(#goldGrad)" />
          <path
            d="M24 16C18 11 10 11 4 16C10 21 18 21 24 16Z"
            stroke="url(#goldGrad)"
            strokeWidth="1.1"
            fill="rgba(212, 175, 55, 0.14)"
          />
          <path
            d="M68 16C74 11 82 11 88 16C82 21 74 21 68 16Z"
            stroke="url(#goldGrad)"
            strokeWidth="1.1"
            fill="rgba(212, 175, 55, 0.14)"
          />
          <circle cx="14" cy="16" r="1.4" fill="#F5D061" />
          <circle cx="78" cy="16" r="1.4" fill="#F5D061" />
          <defs>
            <linearGradient
              id="goldGrad"
              x1="4"
              y1="2"
              x2="88"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#D4AF37" />
              <stop offset="0.5" stopColor="#F5D061" />
              <stop offset="1" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="h-[1px] flex-1 max-w-28 sm:max-w-44 bg-gradient-to-l from-transparent via-[#D4AF37]/70 to-[#F5D061]" />
    </div>
  );
}

export function CornerFiligree({ className = '' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-2.5 sm:inset-3 ${className}`}
      aria-hidden="true"
    >
      <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-[#D4AF37]/55 transition-colors duration-500 group-hover:border-[#F5D061]" />
      <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-[#D4AF37]/55 transition-colors duration-500 group-hover:border-[#F5D061]" />
      <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-[#D4AF37]/55 transition-colors duration-500 group-hover:border-[#F5D061]" />
      <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-[#D4AF37]/55 transition-colors duration-500 group-hover:border-[#F5D061]" />
    </div>
  );
}
