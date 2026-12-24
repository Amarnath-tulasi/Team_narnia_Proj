import { useState } from 'react';
import { WORLDS } from '../data/worlds';
import FloatingArtworkPortal from './FloatingArtworkPortal';

export default function FourWorldsSection({ onEnterWorld }) {
  const [hoveredId, setHoveredId] = useState(null);
  const focusedWorld = WORLDS.find((w) => w.id === hoveredId) || null;

  return (
    <section
      id="worlds"
      className="relative py-24 sm:py-32 overflow-hidden"
      aria-labelledby="worlds-heading"
    >
      {/* Dynamic dark purple cosmic nebula wash shifting to hovered world color */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: focusedWorld
            ? `radial-gradient(ellipse 62% 48% at 50% 48%, ${focusedWorld.glowRgba.replace(/0\.\d+\)/, '0.18)')}, transparent 72%)`
            : 'radial-gradient(ellipse 62% 44% at 50% 46%, rgba(124, 58, 237, 0.14), transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-display text-xs tracking-[0.5em] text-[#e6c27a]">
            FOUR DIMENSIONS
          </p>
          <h2
            id="worlds-heading"
            className="mt-5 font-display text-4xl font-semibold uppercase tracking-[0.12em] text-[#f3f0ff] sm:text-5xl hero-title-glow"
          >
            Choose Your World
          </h2>
          <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#b6bad3]">
            Hover to awaken each floating realm. Step inside to escape the ordinary.
          </p>
        </div>

        {/* Four GSAP-animated floating fantasy island portals (zero low-poly primitives) */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {WORLDS.map((world, idx) => (
            <FloatingArtworkPortal
              key={world.id}
              world={world}
              index={idx}
              isHovered={hoveredId === world.id}
              anyHovered={Boolean(hoveredId)}
              onHover={setHoveredId}
              onSelect={onEnterWorld}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
