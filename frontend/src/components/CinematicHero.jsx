import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useEnvironment';

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

export default function CinematicHero({ onActivate, onExploreWorlds }) {
  const reduce = useReducedMotion();
  const bgSrc = '/art/machine-hero.jpg';

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });

  const sceneX = useTransform(sx, (v) => v * -16);
  const sceneY = useTransform(sy, (v) => v * -10);
  const fogX = useTransform(sx, (v) => v * 34);
  const fogY = useTransform(sy, (v) => v * 14);

  return (
    <section
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden md:items-center"
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== 'mouse') return;
        mx.set((event.clientX / window.innerWidth) * 2 - 1);
        my.set((event.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* Layer 1: inventor workshop drifting gently against the mouse pointer */}
      <motion.div className="workshop-scene absolute -inset-6 -z-30" style={{ x: sceneX, y: sceneY }}>
        <img
          src={bgSrc}
          fetchpriority="high"
          alt="A brass invention sends a controller, a book, a flask and an airship into the air."
          className="hero-art-img animate-kenburns w-full h-full object-cover object-[94%_center] md:object-[76%_center] lg:object-[68%_center] brightness-[0.82] saturate-[1.08]"
        />
      </motion.div>

      {/* Layer 2: drifting violet/indigo atmospheric fog moving with the pointer for depth */}
      <motion.div
        aria-hidden="true"
        className="hero-fog-layer absolute -inset-x-24 bottom-0 -z-20 h-2/3 pointer-events-none"
        style={{ x: fogX, y: fogY }}
      >
        <div
          className="animate-drift w-full h-full opacity-85"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 30% 100%, rgba(42,18,84,0.92), transparent 70%), radial-gradient(ellipse 45% 42% at 75% 95%, rgba(124,58,237,0.34), transparent 70%)',
          }}
        />
      </motion.div>

      <div aria-hidden="true" className="starfield-subtle absolute inset-0 -z-10 opacity-70" />

      {/* Readability scrims */}
      <div
        aria-hidden="true"
        className="hero-scrim-light absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, #080a18 0%, rgba(8,10,24,0.88) 38%, rgba(8,10,24,0.18) 60%, transparent 76%)',
        }}
      />
      <div aria-hidden="true" className="hero-fade-bottom absolute inset-x-0 bottom-0 -z-10 h-44 bg-gradient-to-t from-[#080a18] to-transparent pointer-events-none" />
      <div aria-hidden="true" className="hero-fade-top absolute inset-x-0 top-0 -z-10 h-36 bg-gradient-to-b from-[#080a18]/80 to-transparent pointer-events-none" />

      <motion.div
        initial={reduce ? false : "hidden"}
        animate="show"
        transition={{ staggerChildren: 0.14, delayChildren: 0.12 }}
        className="mx-auto w-full max-w-7xl px-5 pb-12 pt-[max(22rem,50svh)] sm:px-8 md:pt-28 md:pb-24"
      >
        <div className="workshop-copy max-w-2xl">
          <motion.p
            variants={item}
            className="flex items-center gap-3 font-display text-[10px] font-medium tracking-[0.19em] uppercase sm:tracking-[0.3em] text-[#e6c27a] sm:text-sm"
          >
            <span aria-hidden="true" className="h-px w-10 bg-[#e6c27a]/70" />
            The Curiosity Machine
          </motion.p>

          <h1 className="mt-6 max-w-3xl font-display font-semibold uppercase text-[#f7f4ff]">
            <motion.span
              variants={item}
              className="hero-title-glow block text-[clamp(3.8rem,14vw,8.6rem)] leading-[0.9] tracking-[0.04em]"
            >
              Bored?
            </motion.span>
            <motion.span
              variants={item}
              className="mt-5 block text-[clamp(1.35rem,3.6vw,2.75rem)] font-medium leading-tight tracking-[0.14em]"
            >
              Give the machine a spin.
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl font-serif text-2xl italic leading-snug text-[#f3f0ff]/85 sm:text-3xl"
          >
            Try a game, test an idea or chase a question.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onExploreWorlds}
              className="group inline-flex items-center justify-center gap-3 px-5 py-4 rounded-full bg-[#7c3aed] hover:bg-[#8b5cf6] text-white font-display text-[11px] tracking-[0.16em] font-medium uppercase transition-all duration-300 cta-purple-glow"
            >
              Explore the worlds
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={onActivate}
              className="inline-flex items-center justify-center px-5 py-4 rounded-full border border-white/30 bg-[#080a18]/40 hover:border-[#e6c27a] hover:text-[#e6c27a] text-[#f3f0ff] font-display text-[11px] tracking-[0.16em] font-medium uppercase backdrop-blur-sm transition-all duration-300"
            >
              Surprise Me
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
