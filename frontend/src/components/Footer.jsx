import { Link } from 'react-router-dom';
import { WORLDS } from '../data/worlds';
import { VismayoraLogo } from './Navbar';

export default function Footer({ status }) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#080a18]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Link to="/">
              <VismayoraLogo size={24} />
            </Link>
            <p className="font-serif italic text-base text-[#a3a8c3]">
              Step beyond the ordinary. Discover something unexpected.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-7 font-display text-[11px] tracking-[0.28em] uppercase text-[#b6bad3]">
            {WORLDS.map((w) => (
              <Link key={w.id} to={w.route} className="hover:text-[#e6c27a] transition-colors">
                {w.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#7c82a3]">
          <p>© 2026 VISMAYORA. All dimensions reserved.</p>
          <div className="flex items-center gap-3 tracking-[0.12em] uppercase">
            <span className={status?.live ? 'text-emerald-300/80' : 'text-violet-300/75'}>
              {status?.live ? `API: ${status.database === 'mysql' ? 'MySQL' : 'SQLite Live'}` : 'Preview Mode'}
            </span>
            <span aria-hidden="true">·</span>
            <span className={status?.gemini_configured ? 'text-[#e6c27a]' : 'text-sky-300/75'}>
              {status?.gemini_configured ? 'Gemini Live' : 'Curated Archive'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
