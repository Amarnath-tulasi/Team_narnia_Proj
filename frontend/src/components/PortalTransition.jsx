import { lazy, Suspense, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';

const CosmicCanvas = lazy(() => import('./three/CosmicCanvas'));

/**
 * Silky dimensional warp transition using the R3F WarpTunnel starfield streaks
 * + smooth opacity/radial bloom (no jerky CSS scaling or heavy blur thrashing).
 */
export default function PortalTransition({ world, onComplete }) {
  const speedRef = useRef({ value: 18 });

  useEffect(() => {
    if (!world) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const t = window.setTimeout(() => onComplete?.(), 160);
      return () => window.clearTimeout(t);
    }

    speedRef.current.value = 16;
    const tween = gsap.to(speedRef.current, {
      value: 185,
      duration: 0.62,
      ease: 'power2.in',
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        onComplete?.();
      },
    });

    return () => {
      tween.kill();
    };
  }, [world, onComplete]);

  return (
    <AnimatePresence>
      {world && (
        <motion.div
          key={world.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="portal-transition-overlay fixed inset-0 z-[70] flex items-center justify-center bg-[#060714] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Soft world-tinted radial depth glow */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at center, ${world.glowRgba.replace(/0\.\d+\)/, '0.26)')} 0%, rgba(8,10,24,0.65) 48%, #050611 100%)`,
            }}
          />

          {/* Silky starfield warp streaks */}
          <div className="absolute inset-0">
            <Suspense fallback={null}>
              <CosmicCanvas mode="warp" speed={speedRef.current} color={world.accent} active />
            </Suspense>
          </div>

          {/* Minimal floating world sigil & title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.06, y: -6 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center px-6"
          >
            <p
              className="font-display text-[11px] tracking-[0.45em] uppercase opacity-90"
              style={{ color: world.accent }}
            >
              WORLD {world.number}
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-[0.3em] uppercase text-[#f7f4ff]"
              style={{ textShadow: `0 0 36px ${world.glowRgba}` }}
            >
              {world.name}
            </h2>
            <p className="mt-2 font-serif italic text-lg text-[#cfd3ec]/85">
              {world.realm}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
