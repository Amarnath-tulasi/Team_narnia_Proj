import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, BookOpen, Dices, Sparkles } from 'lucide-react';
import { generateTopics } from '../services/api';
import { FALLBACK_TOPICS, LEARNING_CATEGORIES } from '../data/fallbackData';
import { WORLD_MAP } from '../data/worlds';
import TopicVisual from '../components/TopicVisual';

const world = WORLD_MAP.learn;

export default function LearnWorldPage() {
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

  useEffect(() => {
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
    const targetCat = selectedCat || LEARNING_CATEGORIES[0].id;
    setGenerating(true);
    try {
      const data = await generateTopics(targetCat, 5);
      if (Array.isArray(data.topics) && data.topics.length) {
        setTopics(data.topics);
        setSource(data.source || 'curated');
      }
    } finally {
      setGenerating(false);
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
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Multiverse
        </Link>

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-amber-200/15">
          <div className="max-w-2xl">
            <span className="font-display text-[11px] tracking-[0.42em] uppercase text-[#e6c27a]">
              WORLD {world.number} · {world.realm}
            </span>
            <h1 className="mt-4 font-display text-4xl sm:text-6xl font-medium uppercase tracking-[0.14em] text-[#f3f0ff] hero-title-glow">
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
              {generating ? 'Summoning...' : 'Generate Fresh Topics'}
            </button>
            <a
              href="/topics/random"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full font-display text-xs tracking-[0.2em] uppercase font-medium text-[#e6c27a] border border-[#e6c27a]/40 hover:border-[#e6c27a] transition-colors"
            >
              <Dices className="w-4 h-4" />
              Random Rabbit Hole
            </a>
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
              {activeCategoryObj ? activeCategoryObj.name : 'All Manuscripts & Rabbit Holes'}
            </h2>
            <p className="text-xs font-mono tracking-[0.18em] uppercase text-amber-200/75 mt-1">
              {source === 'gemini' ? '✦ Generated Live by Gemini AI' : '✦ Celestial Curated Archive'}
            </p>
          </div>
          {selectedCat && (
            <button
              type="button"
              onClick={() => handleSelectCategory(null)}
              className="text-xs font-mono tracking-[0.16em] uppercase text-slate-300 hover:text-amber-200 transition-colors"
            >
              Show All Realms
            </button>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, i) => (
            <motion.article
              key={`${topic.id}-${i}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: Math.min(i * 0.04, 0.3) }}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/15 bg-gradient-to-b from-[#131a3d]/80 to-[#080d22]/85 hover:border-amber-300/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_46px_rgba(244,201,107,0.16)]"
            >
              <a href={`/topics/${topic.id}`} aria-label={`Open ${topic.title}`} className="relative block focus:outline-none">
                <TopicVisual title={topic.title} categoryName={topic.category_name || activeCategoryObj?.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080a18]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center bg-[#e6c27a] border border-white/35 text-[#080a18] shadow-[0_0_20px_rgba(230,194,122,0.55)] transition-all duration-300 group-hover:scale-110">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>

              <div className="flex-1 flex flex-col p-6">
                <span className="self-start inline-flex items-center gap-1.5 text-[10px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 rounded-full bg-amber-300/12 text-amber-200 border border-amber-300/25">
                  <BookOpen className="w-3 h-3" />
                  {topic.category_name || activeCategoryObj?.name || 'Knowledge'}
                </span>
                <h3 className="mt-4 font-display text-xl tracking-[0.05em] font-semibold text-white group-hover:text-amber-100 transition-colors">
                  {topic.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
                  {topic.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
