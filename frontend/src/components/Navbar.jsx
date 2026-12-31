import { CabinetLink } from './Cabinet';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { WORLDS } from '../data/worlds';
import { useTheme } from '../context/ThemeContext';

export function CuriosityMachineLogo({ size = 28 }) {
  return (
    <span className="inline-flex items-center gap-3 group">
      <img
        src="/curiosity-machine-sigil.svg"
        alt=""
        width={size}
        height={size}
        className="transition-transform duration-500 group-hover:rotate-45 drop-shadow-[0_0_10px_rgba(182,138,255,0.65)]"
      />
      <span className="font-display text-xs sm:text-sm tracking-[0.15em] leading-tight font-medium text-[#f3f0ff] uppercase">
        The Curiosity <span className="block sm:inline">Machine</span>
      </span>
    </span>
  );
}

export default function Navbar({ onSurprise, onNavigateWorld }) {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080a18]/88 backdrop-blur-xl border-b border-white/[0.08] py-3.5'
          : 'bg-gradient-to-b from-[#080a18]/80 via-[#080a18]/28 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <Link to="/" aria-label="The Curiosity Machine Home" className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e6c27a]">
          <CuriosityMachineLogo />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-3 whitespace-nowrap xl:gap-5">
          <Link
            to="/"
            className={`font-display text-[11px] xl:text-xs tracking-[0.18em] xl:tracking-[0.28em] uppercase transition-colors duration-300 ${
              isHome ? 'text-[#e6c27a]' : 'text-[#c9cbe0]/80 hover:text-white'
            }`}
          >
            Home
          </Link>

          {WORLDS.map((world) => {
            const active = pathname.startsWith(world.route) || (world.id === 'learn' && pathname.startsWith('/topics/'));
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => onNavigateWorld(world)}
                className={`font-display text-[11px] xl:text-xs tracking-[0.18em] xl:tracking-[0.28em] uppercase transition-colors duration-300 ${
                  active ? 'text-[#e6c27a]' : 'text-[#c9cbe0]/80 hover:text-white'
                }`}
              >
                {world.name}
              </button>
            );
          })}

          <CabinetLink />
          <button
            type="button"
            onClick={onSurprise}
            title="Surprise Me — Random Portal"
            className="inline-flex items-center gap-1.5 rounded-full font-display text-[11px] tracking-[0.22em] uppercase text-[#e6c27a]/90 hover:text-white border border-[#e6c27a]/35 hover:border-[#e6c27a] px-4 py-1.5 transition-colors duration-300"
          >
            <Sparkles className="w-3 h-3" />
            Surprise Me
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Astral Light Mode' : 'Switch to Cosmic Dark Mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 hover:border-[#e6c27a] text-[#e6c27a] transition-all duration-300 hover:rotate-12"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>

        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="p-2 rounded-full border border-white/15 text-[#e6c27a] transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="p-2 border border-white/15 text-slate-100 hover:border-[#e6c27a]/50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="lg:hidden mx-4 mt-3 p-5 bg-[#0a0d22]/96 backdrop-blur-2xl border border-white/12 flex flex-col gap-3"
          >
            <Link
              to="/"
              className={`font-display text-xs tracking-[0.28em] uppercase py-2 ${
                isHome ? 'text-[#e6c27a]' : 'text-slate-200'
              }`}
            >
              Home
            </Link>
            {WORLDS.map((world) => {
              const active = pathname.startsWith(world.route) || (world.id === 'learn' && pathname.startsWith('/topics/'));
              return (
                <button
                  key={world.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateWorld(world);
                  }}
                  className={`flex items-center justify-between py-2 text-left font-display text-xs tracking-[0.28em] uppercase ${
                    active ? 'text-[#e6c27a]' : 'text-slate-200'
                  }`}
                >
                  <span>{world.name}</span>
                  <span style={{ color: world.accent }}>→</span>
                </button>
              );
            })}
            <CabinetLink mobile />
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSurprise();
              }}
              className="mt-2 py-2.5 rounded-full flex items-center justify-center gap-2 font-display text-xs tracking-[0.24em] uppercase text-white bg-violet-700 hover:bg-violet-600 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" /> Surprise Me
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
