import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { UNIVERSE_HUB_CANDIDATES, WORLDS } from '../data/worlds';
import { useResolvedArtwork } from './FloatingArtworkPortal';

export default function UniverseIdeaSection({ onEnterWorld }) {
  const hubRef = useRef(null);
  const artworkSrc = useResolvedArtwork(UNIVERSE_HUB_CANDIDATES);

  useEffect(() => {
    if (!hubRef.current) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const tween = gsap.to(hubRef.current, {
      y: -12,
      duration: 4.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    return () => tween.kill();
  }, []);

  return (
    <section
      id="universe"
      className="relative py-24 sm:py-32 overflow-hidden"
      aria-labelledby="idea-heading"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
        {/* Left: Artwork-first radial cosmic hub (transparent PNG/WebP or layered CSS nebula + orbital links) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[580px] aspect-[5/4] flex items-center justify-center"
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-full blur-3xl opacity-70"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(139,92,246,0.42), rgba(56,189,248,0.14) 50%, transparent 74%)',
            }}
          />

          <div ref={hubRef} className="relative w-full h-full flex items-center justify-center will-change-transform">
            {artworkSrc ? (
              <img
                src={artworkSrc}
                alt="Four floating worlds orbiting the luminous central VISMAYORA realm"
                className="w-full h-full object-contain mask-universe drop-shadow-[0_0_50px_rgba(139,92,246,0.45)]"
              />
            ) : (
              <div className="relative w-full h-full flex items-center justify-center mask-universe">
                {/* Delicate orbital constellation arcs */}
                <svg viewBox="0 0 560 448" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                  <defs>
                    <linearGradient id="hubOrbitGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#b68aff" stopOpacity="0.8" />
                      <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#e6c27a" stopOpacity="0.65" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="280" cy="224" rx="228" ry="102" fill="none" stroke="url(#hubOrbitGrad)" strokeWidth="1.2" transform="rotate(-10 280 224)" />
                  <ellipse cx="280" cy="224" rx="176" ry="138" fill="none" stroke="#c4b5fd" strokeWidth="0.9" strokeDasharray="4 8" strokeOpacity="0.45" transform="rotate(14 280 224)" />
                </svg>

                {/* Central glowing violet aura core */}
                <div
                  className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full flex flex-col items-center justify-center border border-violet-200/35"
                  style={{
                    background:
                      'radial-gradient(circle at 38% 32%, #f5d0fe 0%, #9333ea 38%, #2e1065 74%, #080a18 100%)',
                    boxShadow: '0 0 90px rgba(168,85,247,0.6), inset 0 0 36px rgba(245,208,254,0.45)',
                  }}
                >
                  <span className="font-display text-[10px] tracking-[0.38em] uppercase text-white/95">
                    VISMAYORA
                  </span>
                </div>

                {/* Four orbiting realm medallions reusing high-res island paintings where available */}
                {[
                  { world: WORLDS[0], cls: 'left-[7%] bottom-[14%] w-20 h-20 sm:w-24 sm:h-24' },
                  { world: WORLDS[1], cls: 'right-[10%] bottom-[12%] w-24 h-24 sm:w-28 sm:h-28' },
                  { world: WORLDS[2], cls: 'left-[5%] top-[24%] w-22 h-22 sm:w-26 sm:h-26' },
                  { world: WORLDS[3], cls: 'right-[5%] top-[20%] w-24 h-24 sm:w-28 sm:h-28' },
                ].map(({ world, cls }) => (
                  <OrbitalMiniWorld
                    key={world.id}
                    world={world}
                    className={cls}
                    onClick={() => onEnterWorld(world)}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right: Editorial Copy & 2x2 Dimension Summary */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <p className="font-display text-xs tracking-[0.5em] text-[#e6c27a]">THE IDEA</p>
          <h2
            id="idea-heading"
            className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.1] tracking-[0.1em] text-[#f3f0ff] sm:text-5xl"
          >
            A universe of curiosity
          </h2>
          <p className="mt-6 font-serif text-2xl italic leading-snug text-[#f3f0ff]/92 sm:text-3xl">
            Step beyond the ordinary. Discover something unexpected.
          </p>
          <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#9ba0be]">
            VISMAYORA is where boredom goes to disappear. One central world, four dimensions around it, and no map. Wander into a game you finish in a minute, a mystery that keeps you up all night, an experiment that shouldn&apos;t work, or a corner of the internet you never knew was there.
          </p>

          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {WORLDS.map((w) => (
              <div
                key={w.id}
                className="border-t pt-4 cursor-pointer group"
                style={{ borderColor: `${w.accent}66` }}
                onClick={() => onEnterWorld(w)}
              >
                <dt
                  className="font-display text-sm font-semibold uppercase tracking-[0.28em] opacity-90 group-hover:opacity-100"
                  style={{ color: w.accent }}
                >
                  {w.name}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#9ba0be] group-hover:text-[#cfd3ec] transition-colors">
                  {w.summary}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function OrbitalMiniWorld({ world, className, onClick }) {
  const src = useResolvedArtwork(world.artCandidates);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Enter ${world.name}`}
      className={`absolute ${className} rounded-full overflow-hidden border transition-transform duration-300 hover:scale-110 flex items-center justify-center`}
      style={{
        borderColor: `${world.accent}88`,
        boxShadow: `0 0 36px ${world.glowRgba}`,
        background: `radial-gradient(circle at 35% 30%, ${world.accent}55, #080a18 78%)`,
      }}
    >
      {src ? (
        <img src={src} alt="" className="w-full h-full object-cover brightness-110" />
      ) : (
        <span className="font-display text-[9px] tracking-[0.2em] uppercase text-white/90">
          {world.name}
        </span>
      )}
    </button>
  );
}
