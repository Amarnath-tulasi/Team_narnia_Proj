import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Dices } from 'lucide-react';
import { getGames, getRandomGame } from '../services/api';
import { GAME_CATEGORIES } from '../data/fallbackData';
import { WORLD_MAP } from '../data/worlds';

const world = WORLD_MAP.play;

export default function PlayWorldPage({ onOpenSpotlight }) {
  const [selectedCat, setSelectedCat] = useState(null);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getGames(selectedCat).then(({ items, live }) => {
      if (!active) return;
      setGames(items);
      setIsLive(live);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [selectedCat]);

  const handleRandom = async () => {
    const { item, live } = await getRandomGame(selectedCat);
    onOpenSpotlight({
      label: 'Play · Gaming Dimension',
      accent: 'play',
      category: item.category_name || 'Browser Game',
      title: item.name,
      description: item.description,
      url: item.url,
      external: true,
      action_text: 'Play Now',
      live,
    });
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      <div
        className="pointer-events-none fixed inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 20% 10%, rgba(157,122,255,0.22), transparent 65%), radial-gradient(ellipse 55% 45% at 85% 25%, rgba(76,201,255,0.16), transparent 60%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.22em] uppercase text-violet-200/80 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Multiverse
        </Link>

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-violet-300/15">
          <div className="max-w-2xl">
            <span className="font-display text-[11px] tracking-[0.42em] uppercase text-[#e6c27a]">
              WORLD {world.number} · {world.realm}
              {!isLive && ' · Preview'}
            </span>
            <h1 className="mt-4 font-display text-4xl sm:text-6xl font-medium uppercase tracking-[0.14em] text-[#f3f0ff] hero-title-glow">
              {world.name}
            </h1>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#b6bad3] leading-relaxed">
              {world.shortDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRandom}
            className="shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs tracking-[0.22em] uppercase font-display font-medium text-white bg-[#7c3aed] hover:bg-[#8b5cf6] transition-all cta-purple-glow"
          >
            <Dices className="w-4 h-4" />
            Pick Random Game
          </button>
        </header>

        {/* Category Filter Portals */}
        <div className="mt-7 flex flex-wrap gap-2.5" role="navigation" aria-label="Game categories">
          <button
            type="button"
            onClick={() => setSelectedCat(null)}
            className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-all border ${
              selectedCat === null
                ? 'border-violet-300 bg-violet-500/30 text-white shadow-[0_0_20px_rgba(157,122,255,0.4)]'
                : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-violet-300/40 hover:text-white'
            }`}
          >
            All Games
          </button>
          {GAME_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-all border ${
                selectedCat === cat.id
                  ? 'border-sky-300 bg-sky-500/25 text-white shadow-[0_0_20px_rgba(76,201,255,0.35)]'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-sky-300/40 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Game Realms Grid */}
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-9 h-9 rounded-full border-2 border-violet-400 border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game, i) => (
              <motion.article
                key={game.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: Math.min(i * 0.04, 0.32) }}
                className="group relative flex flex-col justify-between p-6 rounded-3xl border border-violet-300/15 bg-gradient-to-b from-[#17123a]/75 to-[#090b1f]/80 hover:border-sky-300/45 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(109,93,252,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-200 border border-violet-400/25">
                      {game.category_name || 'Browser Game'}
                    </span>
                    {game.verified && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-300/90">
                        <CheckCircle2 className="w-3 h-3" /> Verified
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl tracking-[0.06em] font-semibold text-white group-hover:text-sky-100 transition-colors">
                    {game.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
                    {game.description}
                  </p>
                </div>

                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-between px-4 py-2.5 rounded-full text-xs font-semibold tracking-[0.16em] uppercase text-white bg-white/[0.06] border border-white/15 group-hover:border-sky-300/60 group-hover:bg-gradient-to-r group-hover:from-[#9d7aff]/35 group-hover:to-[#4cc9ff]/30 transition-all"
                >
                  <span>Play Now</span>
                  <ArrowUpRight className="w-4 h-4 text-sky-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
