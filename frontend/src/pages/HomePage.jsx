import { Sparkles } from 'lucide-react';
import CinematicHero from '../components/CinematicHero';
import FourWorldsSection from '../components/FourWorldsSection';
import UniverseIdeaSection from '../components/UniverseIdeaSection';
import BeyondCarousel from '../components/BeyondCarousel';
import { useReducedMotion } from '../hooks/useEnvironment';

export default function HomePage({ onEnterWorld, onSurprise }) {
  const reducedMotion = useReducedMotion();

  const scrollToWorlds = () => {
    const target = document.getElementById('worlds');
    if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="relative bg-[#080a18]">
      <CinematicHero onEnterWorld={onEnterWorld} onExploreWorlds={scrollToWorlds} />

      <div className="relative z-10">
        <FourWorldsSection onEnterWorld={onEnterWorld} />
        <UniverseIdeaSection onEnterWorld={onEnterWorld} />
        <BeyondCarousel onEnterWorld={onEnterWorld} />

        {/* FINAL ENCHANTED CTA */}
        <section className="relative py-24 sm:py-28 px-5 sm:px-8 border-t border-white/[0.06] overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 60% at 50% 50%, rgba(124,58,237,0.16), transparent 72%)',
            }}
          />
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <p className="font-display text-xs tracking-[0.5em] uppercase text-[#e6c27a]">
              Still Drifting?
            </p>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-semibold uppercase tracking-[0.12em] text-[#f3f0ff] hero-title-glow">
              Let the rift choose
            </h2>
            <p className="mt-5 font-serif italic text-xl sm:text-2xl text-[#b6bad3]">
              One click opens a random game, mystery, experiment, or hidden corner of the web.
            </p>
            <button
              type="button"
              onClick={onSurprise}
              className="mt-9 inline-flex items-center gap-3 px-8 py-4 bg-[#7c3aed] hover:bg-[#8b5cf6] text-white font-display text-xs tracking-[0.24em] font-medium uppercase transition-all duration-300 cta-purple-glow"
            >
              <Sparkles className="w-4 h-4 text-[#e6c27a]" />
              Surprise Me
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
