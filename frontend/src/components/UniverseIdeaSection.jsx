import { useState } from 'react';
import { motion } from 'framer-motion';
import { WORLDS } from '../data/worlds';

const WORLD_ART = {
  play: '/art/world-play.jpg',
  learn: '/art/world-learn.jpg',
  experiment: '/art/world-experiment.jpg',
  explore: '/art/world-explore.jpg',
};

export default function UniverseIdeaSection({ onEnterWorld }) {
  const [hoveredId, setHoveredId] = useState(null);
  const paused = Boolean(hoveredId);

  return (
    <section
      id="universe"
      className="relative py-14 sm:py-16 overflow-hidden"
      aria-labelledby="idea-heading"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid items-center gap-16 lg:grid-cols-[1.12fr_1fr] lg:gap-16">
        {/* Left: Solar-System Magical Portal Hub — 4 Worlds continuously orbiting a central glowing opening */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[520px] aspect-square flex items-center justify-center"
        >
          {/* Ambient nebula halo behind the solar system */}
          <div
            className="pointer-events-none absolute inset-6 rounded-full blur-3xl opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(168,85,247,0.45) 0%, rgba(56,189,248,0.18) 44%, transparent 72%)',
            }}
          />

          {/* Outer faint constellation ring */}
          <svg
            viewBox="0 0 520 520"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="solarOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#b68aff" stopOpacity="0.85" />
                <stop offset="35%" stopColor="#67e8f9" stopOpacity="0.7" />
                <stop offset="70%" stopColor="#e6c27a" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            {/* Main planetary orbit path */}
            <circle
              cx="260"
              cy="260"
              r="186"
              fill="none"
              stroke="url(#solarOrbitGrad)"
              strokeWidth="1.4"
              strokeOpacity="0.7"
            />
            {/* Secondary delicate dashed guide ring */}
            <circle
              cx="260"
              cy="260"
              r="214"
              fill="none"
              stroke="#c4b5fd"
              strokeWidth="0.8"
              strokeDasharray="3 10"
              strokeOpacity="0.4"
            />
            {/* Inner portal harmonic ring */}
            <circle
              cx="260"
              cy="260"
              r="102"
              fill="none"
              stroke="#e9d5ff"
              strokeWidth="0.9"
              strokeDasharray="2 7"
              strokeOpacity="0.38"
            />
          </svg>

          {/* CENTER: Glowing Magical Portal Opening ("The Sun") */}
          <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 rounded-full flex items-center justify-center">
            {/* Pulsing outer portal aura */}
            <div
              className="absolute -inset-6 rounded-full blur-2xl animate-pulse opacity-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,208,254,0.65) 0%, rgba(168,85,247,0.45) 42%, rgba(56,189,248,0.18) 68%, transparent 82%)',
              }}
            />

            {/* Swirling rune outer ring */}
            <svg
              viewBox="0 0 200 200"
              className="absolute inset-0 w-full h-full animate-spin-slow"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="94" fill="none" stroke="#f5d0fe" strokeWidth="1.4" strokeDasharray="6 8" strokeOpacity="0.85" />
              <circle cx="100" cy="100" r="82" fill="none" stroke="#a855f7" strokeWidth="2.2" strokeOpacity="0.7" />
              <polygon points="100,4 106,18 100,32 94,18" fill="#fde68a" />
              <polygon points="100,168 106,182 100,196 94,182" fill="#fde68a" />
            </svg>

            {/* Luminous vortex core */}
            <div
              className="relative w-[78%] h-[78%] rounded-full flex flex-col items-center justify-center overflow-hidden border border-violet-100/60"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, #ffffff 0%, #f5d0fe 22%, #a855f7 52%, #3b0764 82%, #14082e 100%)',
                boxShadow:
                  '0 0 60px rgba(192,132,252,0.85), 0 0 28px rgba(245,208,254,0.6), inset 0 0 28px rgba(255,255,255,0.65)',
              }}
            >
              {/* Counter-rotating inner light spiral */}
              <div
                className="absolute inset-0 animate-spin-reverse opacity-65"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.85), transparent 28%, rgba(103,232,249,0.7), transparent 62%, rgba(253,230,138,0.65), transparent)',
                }}
              />
              <span className="relative font-display text-[9px] sm:text-[10px] tracking-[0.34em] uppercase font-bold text-[#1f0c40] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]">
                VISMAYORA
              </span>
            </div>
          </div>

          {/* REVOLVING ORBIT TRACK — exact percentage coordinates match SVG r=186/520 (35.77%) */}
          <div
            className="absolute inset-0 orbit-ring"
            style={{ animationPlayState: paused ? 'paused' : 'running' }}
          >
            {WORLDS.map((world, idx) => {
              // Exact cardinal points on the r=35.77% circle centered at (50%, 50%)
              const positions = [
                { left: '50%', top: '14.23%' },
                { left: '85.77%', top: '50%' },
                { left: '50%', top: '85.77%' },
                { left: '14.23%', top: '50%' },
              ];
              const pos = positions[idx];
              const isHovered = hoveredId === world.id;

              return (
                <div
                  key={world.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: pos.left, top: pos.top }}
                >
                  {/* Counter-rotation around exact image center keeps every planet upright & dead-center on the ring */}
                  <div
                    className="orbit-planet"
                    style={{ animationPlayState: paused ? 'paused' : 'running' }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredId(world.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(world.id)}
                      onBlur={() => setHoveredId(null)}
                      onClick={() => onEnterWorld(world)}
                      aria-label={`Enter ${world.name} — ${world.realm}`}
                      className="group relative flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e6c27a] rounded-full"
                    >
                      <div
                        className={`relative w-[72px] h-[72px] sm:w-[92px] sm:h-[92px] rounded-full overflow-hidden border-2 transition-all duration-300 ${
                          isHovered ? 'scale-115 brightness-115' : 'brightness-95'
                        }`}
                        style={{
                          borderColor: isHovered ? '#ffffff' : world.accent,
                          boxShadow: isHovered
                            ? `0 0 38px ${world.glowRgba}, 0 0 12px #ffffff`
                            : `0 0 24px ${world.glowRgba}`,
                        }}
                      >
                        <img
                          src={WORLD_ART[world.id]}
                          alt={`${world.name} world`}
                          className="w-full h-full object-cover scale-110"
                        />
                      </div>

                      {/* Positioned absolutely below so label height never pushes the planet off the orbit circle */}
                      <span
                        className={`pointer-events-none absolute top-full mt-2 px-2.5 py-0.5 rounded-full font-display text-[9px] sm:text-[10px] tracking-[0.22em] uppercase whitespace-nowrap border transition-all duration-300 ${
                          isHovered ? 'opacity-100 scale-105' : 'opacity-90'
                        }`}
                        style={{
                          background: 'rgba(8, 10, 24, 0.85)',
                          color: world.accent,
                          borderColor: `${world.accent}66`,
                          boxShadow: `0 0 14px ${world.glowRgba}`,
                        }}
                      >
                        {world.name}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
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
            VISMAYORA is where boredom goes to disappear. One central world, four dimensions orbiting around it, and no map. Wander into a game you finish in a minute, a mystery that keeps you up all night, an experiment that shouldn&apos;t work, or a corner of the internet you never knew was there.
          </p>

          <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {WORLDS.map((w) => (
              <div
                key={w.id}
                className="border-t pt-4 cursor-pointer group"
                style={{ borderColor: `${w.accent}66` }}
                onMouseEnter={() => setHoveredId(w.id)}
                onMouseLeave={() => setHoveredId(null)}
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
