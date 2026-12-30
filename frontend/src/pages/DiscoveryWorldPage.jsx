import { SaveButton } from '../components/Cabinet';
import WorldMark from '../components/WorldMark';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Dices } from 'lucide-react';
import { getDiscoveries, getRandomDiscovery } from '../services/api';
import { WORLD_MAP } from '../data/worlds';
import DiscoveryVisual from '../components/DiscoveryVisual';

export default function DiscoveryWorldPage({ group, onOpenSpotlight }) {
  const isExperiment = group === 'experiment';
  const world = isExperiment ? WORLD_MAP.experiment : WORLD_MAP.explore;

  const [allItems, setAllItems] = useState([]);
  const [selectedCat, setSelectedCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedCat(null);
    getDiscoveries(group).then(({ items, live }) => {
      if (!active) return;
      setAllItems(items);
      setIsLive(live);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [group]);

  const categories = useMemo(
    () => Array.from(new Set(allItems.map((i) => i.category).filter(Boolean))),
    [allItems]
  );

  const visibleItems = useMemo(
    () => (selectedCat ? allItems.filter((i) => i.category === selectedCat) : allItems),
    [allItems, selectedCat]
  );

  const handleRandom = async () => {
    const { item, live } = await getRandomDiscovery(group, selectedCat);
    onOpenSpotlight({
      label: isExperiment ? 'Experiment · Invention Lab' : 'Explore · Discovery Deck',
      accent: isExperiment ? 'experiment' : 'explore',
      category: item.category || world.badge,
      title: item.name,
      description: item.description,
      url: item.url,
      external: true,
      action_text: isExperiment ? 'Launch Experiment' : 'Visit Corner',
      live,
    });
  };

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      <div
        className="pointer-events-none fixed inset-0 opacity-80"
        style={{
          background: `radial-gradient(ellipse 65% 45% at 22% 12%, ${world.glowRgba.replace('0.4', '0.2')}, transparent 65%), radial-gradient(ellipse 55% 45% at 82% 28%, ${world.secondaryRgba.replace('0.3', '0.18')}, transparent 60%)`,
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.22em] uppercase text-slate-300 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the Machine
        </Link>

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="max-w-2xl">
            <span className="flex items-center gap-3 font-display text-[11px] tracking-[0.26em] uppercase" style={{ color: "var(--world-" + world.id + ")" }}>
              <WorldMark world={world} />
              WORLD {world.number} · {world.realm}
              {!isLive && ' · Preview'}
            </span>
            <h1
              className="mt-4 font-display text-[clamp(1.5rem,7vw,2.25rem)] sm:text-6xl font-medium uppercase tracking-[0.14em] text-[#f3f0ff]"
              style={{ textShadow: `0 0 32px ${world.glowRgba}` }}
            >
              {world.name}
            </h1>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#b6bad3] leading-relaxed">
              {world.shortDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRandom}
            className="shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-display text-xs tracking-[0.22em] uppercase font-medium text-[#080a18] transition-all hover:brightness-110"
            style={{
              background: world.accent,
              boxShadow: `0 0 30px ${world.glowRgba}`,
            }}
          >
            <Dices className="w-4 h-4" />
            {isExperiment ? 'Pick Random Experiment' : 'Pick Random Corner'}
          </button>
        </header>

        {/* Sub-category filter chips */}
        <div className="mt-7 flex flex-wrap gap-2.5" role="navigation" aria-label={`${world.name} categories`}>
          <button
            type="button"
            onClick={() => setSelectedCat(null)}
            className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-all border ${
              selectedCat === null ? 'text-white border-white/45' : 'border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
            }`}
            style={
              selectedCat === null
                ? { background: `${world.accent}2c`, boxShadow: `0 0 20px ${world.glowRgba}` }
                : undefined
            }
          >
            All
          </button>
          {categories.map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium transition-all border ${
                  active ? 'text-white border-white/45' : 'border-white/10 bg-white/[0.04] text-slate-300 hover:text-white'
                }`}
                style={
                  active
                    ? { background: `${world.secondary}2c`, boxShadow: `0 0 20px ${world.secondaryRgba}` }
                    : undefined
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <div
              className="w-9 h-9 rounded-full border-2 border-t-transparent animate-spin"
              style={{ borderColor: world.accent, borderTopColor: 'transparent' }}
            />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: Math.min(i * 0.04, 0.32) }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#131234]/75 to-[#080a1c]/85 hover:border-white/35 transition-all duration-300 hover:-translate-y-1"
              >
                <SaveButton description={item.description} compact world={group} title={item.name} url={item.url} className="absolute top-3 right-3 z-10" />
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${isExperiment ? 'Launch' : 'Visit'} ${item.name}`}
                  className="relative block focus:outline-none"
                >
                  <DiscoveryVisual name={item.name} imageUrl={item.image_url} accent={world.accent} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080a18]/55 via-transparent to-transparent" />
                  <span
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center border border-white/35 text-[#080a18] transition-all duration-300 group-hover:"
                    style={{
                      background: world.accent,
                      boxShadow: `0 0 22px ${world.glowRgba}`,
                    }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>

                <div className="flex-1 flex flex-col p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="text-[10px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 rounded-full border"
                      style={{
                        color: world.accent,
                        borderColor: `${world.accent}44`,
                        background: `${world.accent}14`,
                      }}
                    >
                      {item.category || world.badge}
                    </span>
                    {item.verified && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-300/90">
                        <CheckCircle2 className="w-3 h-3" /> Verified
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl tracking-[0.06em] font-semibold text-white">
                    {item.name}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
