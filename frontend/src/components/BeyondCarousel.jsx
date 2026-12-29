import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, FlaskConical, Gamepad2, Library, Sparkles } from 'lucide-react';
import { BEYOND_ITEMS, WORLD_MAP } from '../data/worlds';

const SCENE_ICON = {
  arcade: Gamepad2,
  'galaxy-jar': FlaskConical,
  aurora: Sparkles,
  doorways: Compass,
  'mystery-arch': Library,
};

const SCENE_ART = {
  arcade: '/art/world-play.jpg',
  'galaxy-jar': '/art/world-experiment.jpg',
  aurora: '/art/hero-citadel.jpg',
  doorways: '/art/world-explore.jpg',
  'mystery-arch': '/art/world-learn.jpg',
};

export default function BeyondCarousel({ onEnterWorld }) {
  const scrollerRef = useRef(null);

  const scrollByAmount = (dir) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 390, behavior: 'smooth' });
  };

  return (
    <section
      id="beyond"
      className="relative py-24 sm:py-32 overflow-hidden"
      aria-labelledby="beyond-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
          <div className="min-w-0">
            <p className="font-display text-xs tracking-[0.5em] text-[#e6c27a]">A GLIMPSE</p>
            <h2
              id="beyond-heading"
              className="mt-5 font-display text-4xl font-semibold uppercase leading-tight tracking-[0.1em] text-[#f3f0ff] sm:text-5xl"
            >
              What&apos;s waiting beyond?
            </h2>
          </div>

          <div className="hidden sm:flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Previous experiences"
              className="flex w-12 h-12 items-center justify-center rounded-full border border-white/25 text-[#f3f0ff] transition-colors hover:border-[#e6c27a] hover:text-[#e6c27a]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Next experiences"
              className="flex w-12 h-12 items-center justify-center rounded-full border border-white/25 text-[#f3f0ff] transition-colors hover:border-[#e6c27a] hover:text-[#e6c27a]"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clean editorial luxury showcase — zero primitive 2D canvas shapes */}
        <ul
          ref={scrollerRef}
          className="mt-14 flex gap-7 sm:gap-9 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar"
        >
          {BEYOND_ITEMS.map((item, idx) => {
            const staggered = idx % 2 === 1;
            const Icon = SCENE_ICON[item.scene] || Sparkles;
            const art = SCENE_ART[item.scene];

            return (
              <motion.li
                key={item.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className={`shrink-0 w-[82vw] sm:w-[360px] lg:w-[380px] snap-start ${
                  staggered ? 'sm:mt-14' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    const world = WORLD_MAP[item.worldId];
                    if (world) onEnterWorld({ ...world, route: item.route });
                  }}
                  className="group block w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e6c27a]"
                >
                  <div
                    className="beyond-frame relative aspect-[4/5] w-full overflow-hidden border border-white/[0.1] bg-[#0b0e21] transition-all duration-500 group-hover:border-white/30"
                    style={{
                      boxShadow: 'inset 0 0 60px rgba(8,10,24,0.85)',
                    }}
                  >
                    {art ? (
                      <>
                        <img
                          src={art}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover brightness-[0.82] transition-all duration-700 group-hover:scale-105 group-hover:brightness-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080a18] via-[#080a18]/25 to-[#080a18]/35" />
                      </>
                    ) : (
                      /* Refined minimal atmospheric poster surface with zero childish shapes */
                      <div
                        className="relative w-full h-full flex flex-col items-center justify-center p-8"
                        style={{
                          background: `radial-gradient(ellipse 80% 60% at 50% 42%, ${item.accent}2c 0%, rgba(16,14,42,0.85) 55%, #070916 100%)`,
                        }}
                      >
                        <div className="absolute inset-0 starfield-subtle opacity-55" />
                        <div
                          className="relative w-24 h-24 rounded-full border border-white/15 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
                          style={{
                            background: `radial-gradient(circle, ${item.accent}35, transparent 72%)`,
                            boxShadow: `0 0 48px ${item.accent}38`,
                          }}
                        >
                          <Icon
                            className="w-9 h-9 opacity-90"
                            style={{ color: item.accent }}
                            strokeWidth={1.35}
                          />
                        </div>
                        <p className="relative mt-6 font-serif italic text-lg text-center text-[#cfd3ec]/75 max-w-[20ch]">
                          &ldquo;{item.desc}&rdquo;
                        </p>
                      </div>
                    )}

                    <span className="pointer-events-none absolute top-5 left-6 font-serif text-5xl sm:text-6xl font-normal text-[#f3f0ff]/92 drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]">
                      {item.num}
                    </span>

                    <span
                      className="pointer-events-none absolute bottom-5 left-6 font-display text-[11px] font-medium uppercase tracking-[0.3em]"
                      style={{ color: item.accent }}
                    >
                      {item.worldLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl sm:text-2xl font-medium uppercase tracking-[0.06em] text-[#f3f0ff] group-hover:text-[#e6c27a] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ba0be]">
                    {item.desc}
                  </p>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
