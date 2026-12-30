import { Link } from 'react-router-dom';
import { WORLDS } from '../data/worlds';
import { CuriosityMachineLogo } from './Navbar';

export default function Footer({ onEnterWorld }) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#080a18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link to="/">
              <CuriosityMachineLogo size={24} />
            </Link>
            <p className="font-serif italic text-base text-[#a3a8c3]">
              What are you curious about today?
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-7 font-display text-[11px] tracking-[0.28em] uppercase text-[#b6bad3]">
            {WORLDS.map((w) => (
              <Link key={w.id} to={w.route} onClick={(event) => {
                if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onEnterWorld(w);
              }} className="hover:text-[#e6c27a] transition-colors">
                {w.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#7c82a3]">
          <p>© 2026 The Curiosity Machine. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
