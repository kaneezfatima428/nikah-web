import { Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Darbar', href: '#hero' },
  { label: 'Shayari', href: '#shayari' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Dua', href: '#closing' },
];

export function Navbar() {
  return (
    <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary page sections"
        className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#D4AF37]/30 bg-[#09090B]/80 px-3 py-1.5 sm:px-5 sm:py-2 backdrop-blur-xl shadow-[0_10px_35px_-10px_rgba(0,0,0,0.85),0_0_20px_-6px_rgba(212,175,55,0.22)]"
      >
        <a
          href="#hero"
          className="flex items-center gap-1.5 pr-2.5 sm:pr-3 border-r border-[#D4AF37]/25 font-display text-[11px] sm:text-sm tracking-[0.16em] text-[#F5D061] uppercase whitespace-nowrap"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span className="hidden sm:inline">API Ki Shadi</span>
          <span className="sm:hidden">AKS</span>
        </a>

        <ul className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-block rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-[#E6D5B8]/85 transition-all duration-300 hover:bg-[#58111E]/60 hover:text-[#F5D061]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
