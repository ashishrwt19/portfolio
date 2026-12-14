import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Feather, Sun, Menu, X, ArrowUpRight } from 'lucide-react';
import { CreeperLetterA } from './MinecraftWordmark';
import { PROFILE } from '../data/profile';

export type ThemeMode = 'ink' | 'paper';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: (next: ThemeMode) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Chronicle', href: '#experience' },
  { label: 'Craft', href: '#craft' },
  { label: 'Atelier', href: '#atelier' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#07090B]/80 backdrop-blur-xl py-3.5'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          {/* Monogram + subtle Espada 04 emblem */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="mc-block-frame relative flex h-9 w-9 items-center justify-center border border-white/20 bg-[#0E1217] transition-colors duration-300 group-hover:border-[#10E5A1]">
              <span className="inline-flex items-baseline gap-[1px] font-pixel text-sm font-bold leading-none text-[#F2F1EC]">
                <CreeperLetterA
                  theme={theme}
                  variant="primary"
                  className="inline-block h-[13px] w-[13px]"
                />
                <span>R</span>
              </span>
              <span className="absolute -bottom-1 -right-1 h-2 w-2 bg-[#10E5A1]" />
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="font-pixel text-[11px] font-bold tracking-[0.14em] text-[#F2F1EC]">
                ASHISH RAWAT
              </span>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#8E969D]">
                NO.{PROFILE.espadaMark} // LEAD ENG
              </span>
            </div>
          </a>

          {/* Center nav links */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative font-mono text-xs tracking-[0.18em] text-[#8E969D] uppercase transition-colors hover:text-[#F2F1EC]"
              >
                <span className="mr-1.5 text-[10px] text-[#10E5A1]/70">
                  0{idx + 1}
                </span>
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#10E5A1] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right actions: Ink / Paper Segmented Toggle + Connect CTA */}
          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="Color Theme Mode"
              className="mc-block-frame inline-flex items-center border border-white/15 bg-[#0E1217]/80 p-0.5 backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => onToggleTheme('ink')}
                aria-pressed={theme === 'ink'}
                title="Ink Mode (Hueco Dark)"
                className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                  theme === 'ink'
                    ? 'font-semibold text-[#07090B]'
                    : 'text-[#8E969D] hover:text-[#F2F1EC]'
                }`}
              >
                {theme === 'ink' && (
                  <motion.span
                    layoutId="theme-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#10E5A1]"
                  />
                )}
                <Feather className="relative z-10 h-3 w-3" />
                <span className="relative z-10">Ink</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleTheme('paper')}
                aria-pressed={theme === 'paper'}
                title="Paper Mode (Archival Light)"
                className={`relative inline-flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                  theme === 'paper'
                    ? 'font-semibold text-[#07090B]'
                    : 'text-[#8E969D] hover:text-[#F2F1EC]'
                }`}
              >
                {theme === 'paper' && (
                  <motion.span
                    layoutId="theme-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#10E5A1]"
                  />
                )}
                <Sun className="relative z-10 h-3 w-3" />
                <span className="relative z-10">Paper</span>
              </button>
            </div>

            <a
              href="#contact"
              className="group hidden items-center gap-1.5 border border-[#F2F1EC]/25 bg-[#F2F1EC] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#07090B] uppercase transition-all duration-300 hover:border-[#10E5A1] hover:bg-[#10E5A1] sm:inline-flex"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-[#F2F1EC] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#07090B]/98 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/10 pb-4 font-display text-3xl font-semibold text-[#F2F1EC]"
                >
                  <span className="font-mono text-xs text-[#10E5A1]">0{idx + 1}</span>
                  <span>{link.label}</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 border-b border-white/10 pb-4 font-display text-3xl font-semibold text-[#10E5A1]"
              >
                <span className="font-mono text-xs text-[#10E5A1]">06</span>
                <span>Contact</span>
              </a>
            </nav>

            <div className="flex items-center justify-between font-mono text-xs text-[#8E969D]">
              <span>{PROFILE.email}</span>
              <button
                type="button"
                onClick={() => onToggleTheme(theme === 'ink' ? 'paper' : 'ink')}
                className="border border-white/20 px-3 py-1 text-[10px] uppercase text-[#F2F1EC]"
              >
                Mode: {theme === 'ink' ? 'INK' : 'PAPER'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
