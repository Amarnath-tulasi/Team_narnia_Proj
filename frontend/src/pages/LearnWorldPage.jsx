import { SaveButton } from '../components/Cabinet';
import WorldMark from '../components/WorldMark';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Dices, Sparkles } from 'lucide-react';
import { generateTopics } from '../services/api';
import { FALLBACK_TOPICS, LEARNING_CATEGORIES } from '../data/fallbackData';
import { WORLD_MAP } from '../data/worlds';
import TopicVisual from '../components/TopicVisual';
import { useTheme } from '../context/ThemeContext';

const world = WORLD_MAP.learn;

export default function LearnWorldPage() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = Number(searchParams.get('category')) || null;
  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [topics, setTopics] = useState(() =>
    initialCat
      ? FALLBACK_TOPICS.filter((t) => t.category_id === initialCat)
      : FALLBACK_TOPICS
  );
  const [source, setSource] = useState('curated');
  const [generating, setGenerating] = useState(false);
  const requestId = useRef(0);

  useEffect(() => {
    requestId.current++;
    setGenerating(false);
    setSource('curated');
    const paramCat = Number(searchParams.get('category')) || null;
    setSelectedCat(paramCat);
    setTopics(
      paramCat
        ? FALLBACK_TOPICS.filter((t) => t.category_id === paramCat)
        : FALLBACK_TOPICS
    );
  }, [searchParams]);

  const handleSelectCategory = (id) => {
    setSelectedCat(id);
    if (id) setSearchParams({ category: String(id) });
    else setSearchParams({});
  };

  const handleGenerate = async () => {
    const id = ++requestId.current;
    const targetCat = selectedCat || LEARNING_CATEGORIES[0].id;
    setGenerating(true);
    try {
      const data = await generateTopics(targetCat, 5);
      if (id !== requestId.current) return;
      if (Array.isArray(data.topics) && data.topics.length) {
        setTopics(data.topics);
        setSource(data.source || 'curated');
      }
    } finally {
      if (id === requestId.current) setGenerating(false);
    }
  };

  const activeCategoryObj = LEARNING_CATEGORIES.find((c) => c.id === selectedCat);

  return (
    <div className="relative min-h-screen pt-28 pb-20">
      <div
        className="pointer-events-none fixed inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 8%, rgba(244,201,107,0.18), transparent 65%), radial-gradient(ellipse 50% 40% at 85% 40%, rgba(107,156,255,0.16), transparent 60%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.22em] uppercase text-amber-200/80 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the Machine
        </Link>

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-amber-200/15">
          <div className="max-w-2xl">
            <span className="flex items-center gap-3 font-display text-[11px] tracking-[0.26em] uppercase" style={{ color: "var(--world-" + world.id + ")" }}>
              <WorldMark world={world} />
              WORLD {world.number} · {world.realm}
            </span>
            <h1 className="mt-4 font-display text-[clamp(1.5rem,7vw,2.25rem)] sm:text-6xl font-medium uppercase tracking-[0.14em] text-[#f3f0ff] hero-title-glow">
              {world.name}
            </h1>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#b6bad3] leading-relaxed">
              {world.shortDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleGenerate}
              disabled={generating}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-display text-xs tracking-[0.2em] uppercase font-medium text-[#080a18] bg-[#e6c27a] hover:bg-[#f0d394] disabled:opacity-60 transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              {generating ? 'Finding new topics...' : 'Generate Fresh Topics'}
            </button>
            <Link
              to="/topics/random"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-display text-xs tracking-[0.2em] uppercase font-medium text-[#e6c27a] border border-[#e6c27a]/40 hover:border-[#e6c27a] transition-colors"
            >
              <Dices className="w-4 h-4" />
              Surprise Me with a Topic
            </Link>
          </div>
        </header>

        {/* Seven Knowledge Realms */}
        <section className="mt-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {LEARNING_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(active ? null : cat.id)}
                className={`p-4 rounded-2xl text-left transition-all border ${
                  active
                    ? 'border-amber-300/75 bg-amber-400/15 shadow-[0_0_24px_rgba(244,201,107,0.28)]'
                    : 'border-white/10 bg-[#0d1430]/60 hover:border-amber-200/40'
                }`}
              >
                <span className="text-xl text-amber-200" aria-hidden="true">
                  {cat.sigil}
                </span>
                <span className="mt-2 block font-display text-xs tracking-[0.1em] text-white font-semibold leading-snug">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </section>

        <div className="mt-10 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl tracking-[0.1em] text-white">
              {activeCategoryObj ? activeCategoryObj.name : 'The Curiosity Files'}
            </h2>
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-amber-200/75 mt-1">
              {source === 'gemini' ? '✦ Generated Live by Gemini AI' : '✦ Pick a topic to investigate'}
            </p>
          </div>
          {selectedCat && (
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              className="text-xs font-mono tracking-[0.16em] uppercase text-slate-300 hover:text-amber-200 transition-colors"
            >
              Show All Topics
            </button>
          )}
        </div>

        {/* Minimal Editorial Archive Cards */}
        <p role="status" className="sr-only">{generating ? 'Generating topics' : ''}</p>
        <div aria-busy={generating} className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {generating ? Array.from({ length: 5 }, (_, i) => (
            <div key={i} aria-hidden="true" className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <div className="skeleton h-44" />
              <div className="p-6 space-y-4">
                <div className="skeleton h-3 w-1/3" />
                <div className="skeleton h-7 w-4/5" />
                <div className="skeleton h-4" />
                <div className="skeleton h-4 w-2/3" />
              </div>
            </div>
          )) : topics.map((topic, i) => (
            <motion.article
              key={`${topic.id}-${i}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: Math.min(i * 0.04, 0.28) }}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c27a] ${
                isLight
                  ? 'bg-white border-[#181a20]/10 shadow-[0_6px_24px_rgba(24,26,32,0.05)] hover:border-[#9a7228]/45 hover:shadow-[0_14px_34px_rgba(24,26,32,0.09)]'
                  : 'bg-[#0e122b]/75 border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.32)] hover:border-[#e6c27a]/45 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]'
              }`}
            >
              <SaveButton description={topic.description} compact world="learn" title={topic.title} url={`/topics/${topic.id}`} className="absolute top-3 right-3 z-10" />
              <Link to={`/topics/${topic.id}`} aria-label={`Read article: ${topic.title}`} className="flex flex-col flex-1 focus-visible:ring-2 focus-visible:ring-inset">
                {/* Crisp Artwork Thumbnail */}
                <div className="relative overflow-hidden">
                  <TopicVisual
                    title={topic.title}
                    categoryName={topic.category_name || activeCategoryObj?.name}
                  />
                </div>

                {/* Editorial Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p
                      className={`font-display text-[10px] font-medium tracking-[0.26em] uppercase ${
                        isLight ? 'text-[#9a7228]' : 'text-[#e6c27a]/85'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')} · {topic.category_name || activeCategoryObj?.name || 'Archive'}
                    </p>
                    <h3
                      className={`mt-3 font-display text-lg leading-snug tracking-[0.03em] font-semibold transition-colors ${
                        isLight
                          ? 'text-[#181a20] group-hover:text-[#9a7228]'
                          : 'text-[#f3f0ff] group-hover:text-[#e6c27a]'
                      }`}
                    >
                      {topic.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm leading-relaxed line-clamp-2 ${
                        isLight ? 'text-[#525663]' : 'text-[#9ba0be]'
                      }`}
                    >
                      {topic.description}
                    </p>
                  </div>

                  {/* Subtle Footer with Sliding Arrow */}
                  <div
                    className={`mt-5 pt-4 border-t flex items-center justify-between ${
                      isLight ? 'border-[#181a20]/8' : 'border-white/[0.08]'
                    }`}
                  >
                    <span
                      className={`font-display text-[10px] font-medium tracking-[0.24em] uppercase transition-colors ${
                        isLight
                          ? 'text-[#343844] group-hover:text-[#9a7228]'
                          : 'text-[#c9cbe0]/80 group-hover:text-[#e6c27a]'
                      }`}
                    >
                      Read Article
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isLight
                          ? 'text-[#626775] group-hover:text-[#9a7228]'
                          : 'text-[#9ba0be] group-hover:text-[#e6c27a]'
                      }`}
                    />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
