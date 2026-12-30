import { SaveButton } from '../components/Cabinet';
import WorldMark from '../components/WorldMark';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Dices, Play } from 'lucide-react';
import { getGames, getRandomGame } from '../services/api';
import { GAME_CATEGORIES } from '../data/fallbackData';
import { WORLD_MAP } from '../data/worlds';
import GameVisual from '../components/GameVisual';
import { useTheme } from '../context/ThemeContext';

const world = WORLD_MAP.play;

export default function PlayWorldPage({ onOpenSpotlight }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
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
      label: 'Play · Clockwork Arcade',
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
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the Machine
        </Link>

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-violet-300/15">
          <div className="max-w-2xl">
            <span className="flex items-center gap-3 font-display text-[11px] tracking-[0.26em] uppercase" style={{ color: "var(--world-" + world.id + ")" }}>
              <WorldMark world={world} />
              WORLD {world.number} · {world.realm}
              {!isLive && ' · Preview'}
            </span>
            <h1 className="mt-4 font-display text-[clamp(1.5rem,7vw,2.25rem)] sm:text-6xl font-medium uppercase tracking-[0.14em] text-[#f3f0ff] hero-title-glow">
              {world.name}
            </h1>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#b6bad3] leading-relaxed">
              {world.shortDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRandom}
            className="shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-xs tracking-[0.22em] uppercase font-display font-medium text-white bg-[#7c3aed] hover:bg-[#8b5cf6] transition-all cta-purple-glow"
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

        {/* Arcade Handheld Console Cards with Joystick & Action Deck */}
        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-9 h-9 rounded-full border-2 border-violet-400 border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {games.map((game, i) => (
              <motion.article
                key={game.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: Math.min(i * 0.04, 0.32) }}
                className={`group relative flex flex-col justify-between p-3.5 rounded-[2rem] border-2 transition-all duration-300 hover:-translate-y-1.5 ${
                  isLight
                    ? 'bg-gradient-to-b from-[#ffffff] to-[#f4f0e8] border-[#e2dcd0] shadow-[0_14px_30px_rgba(24,26,32,0.07)] hover:border-[#9a7228]/45 hover:shadow-[0_18px_38px_rgba(24,26,32,0.11)]'
                    : 'bg-gradient-to-b from-[#1e1846] via-[#13102e] to-[#0c0a21] border-violet-400/25 shadow-[0_18px_42px_rgba(0,0,0,0.6)] hover:border-sky-300/55 hover:shadow-[0_20px_54px_rgba(124,58,237,0.28)]'
                }`}
              >
                {/* Top Arcade Console Bezel + Power LED */}
                <div className="flex items-center justify-between px-3 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    <span className="text-[9px] font-mono tracking-[0.24em] uppercase opacity-75">
                      {game.category_name || 'ARCADE'}
                    </span>
                  </div>
                  {game.verified && (
                    <span className="inline-flex items-center gap-1 text-[9px] font-mono text-emerald-400/90">
                      <CheckCircle2 className="w-3 h-3" /> READY
                    </span>
                  )}
                </div>

                <SaveButton description={game.description} compact world="play" title={game.name} url={game.url} className="absolute top-14 right-6 z-10" />
                <a
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Play ${game.name}`}
                  className={`relative block rounded-2xl overflow-hidden border-[3px] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    isLight ? 'border-[#27262e]/75' : 'border-[#070614]'
                  }`}
                >
                  <GameVisual name={game.name} imageUrl={game.image_url} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080a18]/50 via-transparent to-transparent" />
                </a>

                {/* Game Title & Description */}
                <div className="px-2.5 pt-4 pb-3 flex-1">
                  <h2
                    className={`font-display text-lg tracking-[0.06em] font-semibold transition-colors ${
                      isLight ? 'text-[#181a20]' : 'text-white group-hover:text-sky-100'
                    }`}
                  >
                    {game.name}
                  </h2>
                  <p
                    className={`mt-1.5 text-[13px] leading-relaxed line-clamp-2 ${
                      isLight ? 'text-[#525663]' : 'text-slate-300/85'
                    }`}
                  >
                    {game.description}
                  </p>
                </div>

                {/* Bottom Console Control Deck — Joystick + A/B LEDs + Launch ▶ */}
                <div
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl border ${
                    isLight
                      ? 'bg-[#faf8f4] border-[#e2dcd0]'
                      : 'bg-[#090819]/80 border-white/[0.07]'
                  }`}
                >
                  {/* Tactile mini joystick base + tilting stick */}
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className={`relative w-10 h-10 rounded-full flex items-center justify-center border ${
                        isLight
                          ? 'bg-[#efeae0] border-[#d6cfc0] shadow-inner'
                          : 'bg-[#171333] border-violet-300/25 shadow-inner'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full bg-gradient-to-br from-[#a78bfa] to-[#5b21b6] border border-white/30 shadow-[0_0_12px_rgba(139,92,246,0.65)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                      />
                    </div>
                    {/* Decorative A / B dots */}
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-3 h-3 rounded-full bg-sky-400/80 shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
                      <span className="w-3 h-3 rounded-full bg-fuchsia-400/80 shadow-[0_0_8px_rgba(232,121,249,0.5)]" />
                    </div>
                  </div>

                  {/* Round Play Trigger Button */}
                  <a
                    href={game.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Launch ${game.name}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7c3aed] hover:bg-[#8b5cf6] text-white font-display text-[10px] tracking-[0.2em] uppercase shadow-[0_0_20px_rgba(124,58,237,0.55)] transition-all duration-300 group-hover:scale-105"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Play
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
