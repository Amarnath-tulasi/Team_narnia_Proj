import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Checks a prioritized list of candidate artwork URLs (preferring transparent PNG/WebP)
 * and renders the first one that exists. Gracefully falls back to an atmospheric glowing
 * arcane portal emblem if a custom fantasy painting hasn't been placed in /public/art/ yet.
 */
export function useResolvedArtwork(candidates) {
  const [src, setSrc] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const list = Array.isArray(candidates) ? candidates.filter(Boolean) : [];
    if (list.length === 0) {
      setSrc(null);
      return;
    }

    const tryNext = (idx) => {
      if (cancelled || idx >= list.length) {
        if (!cancelled) setSrc(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        if (!cancelled) setSrc(list[idx]);
      };
      img.onerror = () => tryNext(idx + 1);
      img.src = list[idx];
    };

    tryNext(0);
    return () => {
      cancelled = true;
    };
  }, [JSON.stringify(candidates)]);

  return src;
}

/**
 * Reusable GSAP-powered floating fantasy island showcase container.
 * Uses CSS masks, glowing atmospheric halos, edge particle drift, and mouse-driven
 * parallax instead of low-poly 3D cones/cylinders.
 */
export default function FloatingArtworkPortal({
  world,
  isHovered,
  anyHovered,
  onHover,
  onSelect,
  index = 0,
}) {
  const floatRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const artworkSrc = useResolvedArtwork(world.artCandidates);
  const isRasterMask = artworkSrc && artworkSrc.endsWith('.jpg');
  const dimmed = anyHovered && !isHovered;

  // GSAP continuous organic floating motion (gentle bob + subtle breathing tilt)
  useEffect(() => {
    if (!floatRef.current) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const tl = gsap.to(floatRef.current, {
      y: index % 2 === 0 ? -14 : -10,
      rotation: index % 2 === 0 ? 1.2 : -1.2,
      duration: 3.6 + index * 0.45,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: index * 0.35,
    });

    return () => tl.kill();
  }, [index]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12, px: x * 14, py: y * 10 });
  };

  return (
    <div
      className={`transition-all duration-500 ${dimmed ? 'opacity-42 scale-[0.97]' : 'opacity-100'}`}
      style={{ perspective: '1100px' }}
    >
      <button
        type="button"
        onMouseEnter={() => onHover(world.id)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
          onHover(null);
        }}
        onFocus={() => onHover(world.id)}
        onBlur={() => onHover(null)}
        onClick={() => onSelect(world)}
        className="group relative w-full text-center flex flex-col items-center py-6 px-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#e6c27a]"
        style={{
          transform: isHovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.06)`
            : 'rotateX(0deg) rotateY(0deg) scale(1)',
          transition: 'transform 220ms ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Floating Island Stage */}
        <div className="relative w-60 h-60 sm:w-64 sm:h-64 mb-7 flex items-center justify-center">
          {/* Atmospheric nebula glow halo behind island */}
          <div
            className={`absolute inset-2 rounded-full blur-3xl transition-opacity duration-500 ${
              isHovered ? 'opacity-65' : 'opacity-28'
            }`}
            style={{
              background: `radial-gradient(circle, ${world.accent} 0%, ${world.secondary} 45%, transparent 72%)`,
              transform: `translate(${tilt.px * -0.4}px, ${tilt.py * -0.4}px)`,
            }}
          />

          {/* Orbiting luminous arcane ring */}
          <svg
            viewBox="0 0 280 280"
            className={`absolute inset-0 w-full h-full pointer-events-none animate-spin-slow transition-opacity duration-500 ${
              isHovered ? 'opacity-90' : 'opacity-36'
            }`}
            aria-hidden="true"
          >
            <circle
              cx="140"
              cy="140"
              r="128"
              fill="none"
              stroke={world.accent}
              strokeWidth="0.9"
              strokeDasharray="3 9"
            />
            <ellipse
              cx="140"
              cy="140"
              rx="132"
              ry="48"
              fill="none"
              stroke={world.accent}
              strokeWidth="1.15"
              strokeOpacity="0.72"
              transform="rotate(-22 140 140)"
            />
            <circle cx="24" cy="186" r="3" fill={world.accent} />
            <circle cx="256" cy="92" r="2.4" fill="#f5f3ff" />
          </svg>

          {/* Island Artwork Layer (GSAP floating + parallax) */}
          <div
            ref={floatRef}
            className="relative w-[92%] h-[92%] flex items-center justify-center will-change-transform"
            style={{
              transform: `translate3d(${tilt.px * 0.55}px, ${tilt.py * 0.55}px, 24px)`,
            }}
          >
            {artworkSrc ? (
              <img
                src={artworkSrc}
                alt={`${world.name} — ${world.realm} floating fantasy island`}
                className={`island-artwork w-full h-full object-contain transition-all duration-500 ${
                  isRasterMask ? 'scale-[1.12] object-cover mask-island mix-blend-lighten' : ''
                } ${isHovered ? 'brightness-115 scale-[1.16]' : 'brightness-95'}`}
                style={{
                  filter: `drop-shadow(0 0 ${isHovered ? '32px' : '16px'} ${world.glowRgba})`,
                }}
              />
            ) : (
              /* Refined minimal dark-void medallion when transparent artwork isn't present yet */
              <div
                className={`relative w-[78%] h-[78%] rounded-full flex flex-col items-center justify-center border transition-all duration-500 ${
                  isHovered ? 'border-white/45 brightness-115' : 'border-white/15'
                }`}
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${world.accent}28 0%, #090b1d 72%)`,
                  boxShadow: `inset 0 0 38px ${world.glowRgba.replace(/0\.\d+\)/, '0.28)')}, 0 0 ${isHovered ? '46px' : '22px'} ${world.glowRgba.replace(/0\.\d+\)/, '0.24)')}`,
                }}
              >
                <div
                  className="absolute inset-5 rounded-full border border-dashed animate-spin-reverse opacity-45"
                  style={{ borderColor: world.accent }}
                />
                <span className="relative font-display text-xs tracking-[0.34em] uppercase text-white/90">
                  {world.name}
                </span>
                <span className="relative mt-2 font-serif italic text-xs text-[#9ba0be]">
                  {world.realm}
                </span>
              </div>
            )}
          </div>

          {/* Floating drifting edge shimmer dots */}
          <span
            className="pointer-events-none absolute top-7 right-8 w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: world.accent, boxShadow: `0 0 10px ${world.accent}` }}
          />
          <span
            className="pointer-events-none absolute bottom-10 left-9 w-1 h-1 rounded-full animate-pulse"
            style={{ backgroundColor: '#f5f3ff', animationDelay: '1.1s' }}
          />
        </div>

        {/* World Meta & Regal Typography */}
        <p className="font-display text-[10px] tracking-[0.38em] uppercase text-[#9ba0be]">
          <span style={{ color: world.accent }}>{world.number}</span> · {world.realm}
        </p>

        <h3
          className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[0.22em] text-[#f3f0ff] transition-all duration-300"
          style={{ textShadow: isHovered ? `0 0 26px ${world.glowRgba}` : 'none' }}
        >
          {world.name}
        </h3>

        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#9ba0be] max-w-[26ch]">
          {world.shortDesc}
        </p>

        <span
          className={`mt-5 inline-flex items-center font-display text-[11px] font-medium tracking-[0.28em] uppercase border-b pb-1 transition-all duration-300 ${
            isHovered ? 'gap-3.5 opacity-100' : 'gap-2 opacity-80'
          }`}
          style={{
            color: world.accent,
            borderColor: isHovered ? world.accent : `${world.accent}55`,
          }}
        >
          {world.cta}
          <span aria-hidden="true">→</span>
        </span>
      </button>
    </div>
  );
}
